const { app, BrowserWindow, ipcMain, Tray, Menu } = require('electron');
const express = require('express');
const cors = require('cors');
const escpos = require('escpos');
const path = require('path');

let mainWindow;
let server;
let tray;
let printerStatus = {
  connected: false,
  lastError: null,
  printCount: 0
};

// Initialize USB adapter with compatibility patch for usb@2.x
const usb = require('usb');
const EventEmitter = require('events');

// Patch usb module to add missing event emitter methods for escpos-usb compatibility
if (!usb.on) {
  const usbEvents = new EventEmitter();
  usb.on = usbEvents.on.bind(usbEvents);
  usb.removeListener = usbEvents.removeListener.bind(usbEvents);
  usb.emit = usbEvents.emit.bind(usbEvents);
  
  // Monitor device changes if available
  if (usb.getDeviceList) {
    let previousDevices = usb.getDeviceList();
    setInterval(() => {
      const currentDevices = usb.getDeviceList();
      // Simple device count change detection
      if (currentDevices.length < previousDevices.length) {
        const detached = previousDevices.find(d => !currentDevices.includes(d));
        if (detached) usb.emit('detach', detached);
      }
      previousDevices = currentDevices;
    }, 1000);
  }
}

escpos.USB = require('escpos-usb');

function createServer() {
  const expressApp = express();
  
  // CORS configuration
  expressApp.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }));
  
  // Body parsers
  expressApp.use(express.json({ limit: '10mb' }));
  expressApp.use(express.urlencoded({ extended: true, limit: '10mb' }));
  
  // Logging middleware
  expressApp.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
  });

  // Health check endpoint
  expressApp.get('/health', (req, res) => {
    res.json({
      status: 'running',
      printer: printerStatus,
      uptime: process.uptime(),
      version: app.getVersion()
    });
  });

  // List available printers
  expressApp.get('/printers', (req, res) => {
    try {
      const devices = escpos.USB.findPrinter();
      res.json({
        success: true,
        printers: devices.map((device, index) => ({
          id: index,
          vendorId: device.deviceDescriptor.idVendor,
          productId: device.deviceDescriptor.idProduct
        }))
      });
    } catch (error) {
      console.error('Error listing printers:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to list printers',
        details: error.message
      });
    }
  });

  // Test print endpoint
  expressApp.post('/test-print', (req, res) => {
    try {
      const device = new escpos.USB();
      const printer = new escpos.Printer(device);

      device.open((error) => {
        if (error) {
          console.error('Printer connection error:', error);
          printerStatus.connected = false;
          printerStatus.lastError = error.message;
          return res.status(500).json({
            success: false,
            error: 'Printer connection failed',
            details: error.message
          });
        }

        printerStatus.connected = true;
        printerStatus.lastError = null;

        printer
          .align('ct')
          .size(1, 1)
          .text('Kwikbi Print Server\n')
          .size(0, 0)
          .text('Test Print Successful\n')
          .text(`${new Date().toLocaleString()}\n`)
          .text('================================\n')
          .feed(2)
          .cut()
          .close(() => {
            printerStatus.printCount++;
            updateWindow();
            res.json({ success: true, message: 'Test print completed' });
          });
      });
    } catch (error) {
      console.error('Test print error:', error);
      printerStatus.connected = false;
      printerStatus.lastError = error.message;
      res.status(500).json({
        success: false,
        error: 'Printer not found',
        details: error.message
      });
    }
  });

  // Main print endpoint
  expressApp.post('/print', (req, res) => {
    console.log('Print request received');
    
    const {
      sale,
      storeName = 'My Store',
      soldBy = 'Cashier',
      amountPaid = 0,
      change = 0,
      currency = 'GHS',
      address = '',
      phone = '',
      logoUrl = '',
      footer = 'Thank you for your purchase!'
    } = req.body;
    
    if (!sale) {
      return res.status(400).json({
        success: false,
        error: 'Sale data is required'
      });
    }

    try {
      const device = new escpos.USB();
      const printer = new escpos.Printer(device);

      device.open((error) => {
        if (error) {
          console.error('Printer error:', error);
          printerStatus.connected = false;
          printerStatus.lastError = error.message;
          updateWindow();
          return res.status(500).json({
            success: false,
            error: 'Printer connection failed',
            details: error.message
          });
        }

        printerStatus.connected = true;
        printerStatus.lastError = null;

        try {
          // Print header
          printer
            .align('ct')
            .size(1, 1)
            .style('bu')
            .text(`${storeName}\n`)
            .style('normal')
            .size(0, 0);
          
          // Store details
          if (address) {
            printer.text(`${address}\n`);
          }
          if (phone) {
            printer.text(`Tel: ${phone}\n`);
          }
          
          printer
            .text(`${footer}\n`)
            .text('================================\n')
            .align('lt');
          
          // Receipt details
          printer
            .text(`Receipt #: ${sale.sale_id || 'N/A'}\n`)
            .text(`Date: ${new Date(sale.created_at || Date.now()).toLocaleString()}\n`)
            .text(`Cashier: ${soldBy}\n`);
          
          if (sale.customer_name) {
            printer.text(`Customer: ${sale.customer_name}\n`);
          }
          
          if (sale.voucher_created) {
            printer.text(`Voucher: ${sale.voucher_created}\n`);
          }
          
          printer.text('================================\n');
          
          // Items
          if (sale.items && Array.isArray(sale.items)) {
            sale.items.forEach(item => {
              const itemName = item.product_name || item.product_id || 'Item';
              const qty = item.qty || item.quantity || 1;
              const price = item.price || 0;
              const total = (price * qty).toFixed(2);
              
              printer
                .text(`${itemName}\n`)
                .text(`  ${qty} x ${currency} ${price.toFixed(2)} = ${currency} ${total}\n`);
            });
          }
          
          printer.text('--------------------------------\n');
          
          // Totals
          const totalAmount = sale.total_amount || sale.total || 0;
          printer
            .size(1, 1)
            .text(`TOTAL: ${currency} ${totalAmount.toFixed(2)}\n`)
            .size(0, 0)
            .text(`Payment: ${sale.payment_method || 'Cash'}\n`);
          
          if (amountPaid > 0) {
            printer
              .text(`Paid: ${currency} ${amountPaid.toFixed(2)}\n`)
              .text(`Change: ${currency} ${change.toFixed(2)}\n`);
          }
          
          printer
            .text('================================\n')
            .align('ct')
            .text('Visit us again!\n')
            .feed(2)
            .cut()
            .close(() => {
              printerStatus.printCount++;
              updateWindow();
              console.log('Print successful');
              res.json({
                success: true,
                message: 'Printed successfully',
                receiptId: sale.sale_id
              });
            });
        } catch (printError) {
          console.error('Print formatting error:', printError);
          device.close();
          res.status(500).json({
            success: false,
            error: 'Print formatting failed',
            details: printError.message
          });
        }
      });
    } catch (error) {
      console.error('Printer initialization error:', error);
      printerStatus.connected = false;
      printerStatus.lastError = error.message;
      updateWindow();
      res.status(500).json({
        success: false,
        error: 'Printer not found',
        details: error.message
      });
    }
  });

  // Error handling
  expressApp.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      details: err.message
    });
  });

  const PORT = process.env.PORT || 3000;
  server = expressApp.listen(PORT, () => {
    console.log(`Print server running on port ${PORT}`);
    updateWindow();
  });

  server.on('error', (error) => {
    console.error('Server error:', error);
    if (error.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use`);
    }
  });
}

function createWindow() {
  const windowOptions = {
    width: 500,
    height: 400,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    title: 'Kwikbi Print Server'
  };
  
  // Add icon only if it exists
  const fs = require('fs');
  const iconPath = path.join(__dirname, 'icon.png');
  if (fs.existsSync(iconPath)) {
    windowOptions.icon = iconPath;
  }
  
  mainWindow = new BrowserWindow(windowOptions);

  mainWindow.loadFile('index.html');
  
  // Hide instead of close
  mainWindow.on('close', (event) => {
    if (!app.isQuitting) {
      event.preventDefault();
      mainWindow.hide();
    }
  });

  // Development mode
  if (process.argv.includes('--dev')) {
    mainWindow.webContents.openDevTools();
  }
}

function createTray() {
  // Create tray icon - skip if icon doesn't exist
  const iconPath = path.join(__dirname, 'icon.png');
  const fs = require('fs');
  
  if (!fs.existsSync(iconPath)) {
    console.log('Tray icon not found, skipping tray creation');
    return;
  }
  
  try {
    tray = new Tray(iconPath);
  } catch (error) {
    console.error('Failed to create tray:', error.message);
    return;
  }
  
  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Show Window',
      click: () => {
        mainWindow.show();
      }
    },
    {
      label: 'Test Print',
      click: () => {
        // Trigger test print
        fetch('http://localhost:3000/test-print', { method: 'POST' })
          .catch(err => console.error('Test print failed:', err));
      }
    },
    { type: 'separator' },
    {
      label: `Status: ${printerStatus.connected ? 'Connected' : 'Disconnected'}`,
      enabled: false
    },
    {
      label: `Prints: ${printerStatus.printCount}`,
      enabled: false
    },
    { type: 'separator' },
    {
      label: 'Quit',
      click: () => {
        app.isQuitting = true;
        app.quit();
      }
    }
  ]);
  
  tray.setToolTip('Kwikbi Print Server');
  tray.setContextMenu(contextMenu);
  
  tray.on('click', () => {
    mainWindow.show();
  });
}

function updateWindow() {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send('status-update', printerStatus);
  }
  if (tray) {
    const contextMenu = Menu.buildFromTemplate([
      {
        label: 'Show Window',
        click: () => mainWindow.show()
      },
      {
        label: 'Test Print',
        click: () => {
          fetch('http://localhost:3000/test-print', { method: 'POST' })
            .catch(err => console.error('Test print failed:', err));
        }
      },
      { type: 'separator' },
      {
        label: `Status: ${printerStatus.connected ? 'Connected ✓' : 'Disconnected ✗'}`,
        enabled: false
      },
      {
        label: `Prints: ${printerStatus.printCount}`,
        enabled: false
      },
      { type: 'separator' },
      {
        label: 'Quit',
        click: () => {
          app.isQuitting = true;
          app.quit();
        }
      }
    ]);
    tray.setContextMenu(contextMenu);
  }
}

// IPC handlers
ipcMain.handle('get-status', () => printerStatus);
ipcMain.handle('test-print', async () => {
  try {
    const response = await fetch('http://localhost:3000/test-print', {
      method: 'POST'
    });
    return await response.json();
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// App lifecycle
app.whenReady().then(() => {
  createWindow();
  createTray();
  createServer();
});

app.on('window-all-closed', () => {
  // Don't quit on macOS
  if (process.platform !== 'darwin') {
    if (server) server.close();
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  } else {
    mainWindow.show();
  }
});

app.on('before-quit', () => {
  app.isQuitting = true;
  if (server) {
    server.close();
  }
});
