const { app, BrowserWindow } = require('electron');
const express = require('express');
const escpos = require('escpos');
const path = require('path');

let mainWindow;
let server;

function createServer() {
  const expressApp = express();
  
  // CORS middleware first
  expressApp.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    
    if (req.method === 'OPTIONS') {
      console.log('OPTIONS request received');
      return res.sendStatus(200);
    }
    next();
  });
  
  // JSON parser after CORS
  expressApp.use(express.json({ limit: '10mb' }));
  expressApp.use(express.urlencoded({ extended: true }));
  expressApp.use(express.text({ type: 'text/plain' }));
  
  escpos.USB = require('escpos-usb');
  
  expressApp.post('/print', (req, res) => {
    console.log('Method:', req.method);
    console.log('Headers:', req.headers);
    console.log('Raw body:', req.body);
    
    let parsedBody;
    if (typeof req.body === 'string') {
      try {
        parsedBody = JSON.parse(req.body);
      } catch (e) {
        return res.status(400).json({ error: 'Invalid JSON' });
      }
    } else {
      parsedBody = req.body;
    }
    
    console.log('Parsed body:', parsedBody);
    
    if (!parsedBody) {
      return res.status(400).json({ error: 'Request body is required' });
    }
    
    const { sale, storeName, soldBy, amountPaid, change, currency, address, phone, logoUrl } = parsedBody;
    
    if (!sale) {
      return res.status(400).json({ error: 'Sale data is required' });
    }

    try {
      const device = new escpos.USB();
      const printer = new escpos.Printer(device);

      device.open((error) => {
        if (error) {
          console.error('Printer error:', error);
          return res.status(500).json({ error: 'Printer connection failed', details: error.message });
        }

        const receiptText = generateReceipt(sale, storeName, soldBy, amountPaid, change, currency, address, phone);
        
        printer
          .align('ct')
          .size(1, 1)
          .style('bu')
          .text(`${storeName}\n`)
          .style('normal')
          .size(0, 0)
          .align('ct');
        
        // Add address if provided
        if (address) {
          printer.text(`${address}\n`);
        }
        
        // Add phone if provided
        if (phone) {
          printer.text(`Tel: ${phone}\n`);
        }
        
        printer
          .text('Thank you for your purchase!\n')
          .align('lt')
          .text('================================\n')
          .text(`Receipt #: ${sale.sale_id}\n`)
          .text(`Date: ${new Date(sale.created_at).toLocaleString()}\n`)
          .text(`Cashier: ${soldBy}\n`)
          .text(sale.voucher_created ? `Voucher: ${sale.voucher_created}\n` : '')
          .text(generateItemsText(sale, currency))
          .text('--------------------------------\n')
          .text(`TOTAL: ${currency} ${sale.total_amount.toFixed(2)}\n`)
          .text(`Payment: ${sale.payment_method || 'cash'}\n`)
          .text(amountPaid > 0 ? `Paid: ${currency} ${amountPaid.toFixed(2)}\n` : '')
          .text(amountPaid > 0 ? `Change: ${currency} ${change.toFixed(2)}\n` : '')
          .text('================================\n')
          .text('Visit us again!\n')
          .cut()
          .close();

        console.log('Print successful');
        res.json({ success: true, message: 'Printed successfully' });
      });
    } catch (error) {
      console.error('Catch error:', error);
      res.status(500).json({ error: 'Printer not found', details: error.message });
    }
  });

  function generateItemsText(sale, currency) {
    let itemsText = '';
    sale.items.forEach(item => {
      itemsText += `${item.product_id}\n`;
      itemsText += `  x${item.qty}    ${currency} ${(item.price * item.qty).toFixed(2)}\n`;
    });
    return itemsText;
  }

  function generateReceipt(sale, storeName = 'My Store', soldBy = 'Cashier', amountPaid = 0, change = 0, currency = 'GHS', address = '', phone = '') {
    const formatCurrency = (amount) => `${currency} ${amount.toFixed(2)}`;
    
    let receipt = '';
    receipt += `${storeName}\n`;
    
    // Add address if provided
    if (address) {
      receipt += `${address}\n`;
    }
    
    // Add phone if provided
    if (phone) {
      receipt += `Tel: ${phone}\n`;
    }
    
    receipt += '================================\n';
    receipt += `Receipt #: ${sale.sale_id}\n`;
    receipt += `Date: ${new Date(sale.created_at).toLocaleString()}\n`;
    receipt += `Cashier: ${soldBy}\n`;
    
    if (sale.voucher_created) {
      receipt += `Voucher: ${sale.voucher_created}\n`;
    }
    
    // Items
    sale.items.forEach(item => {
      receipt += `${item.product_id}\n`;
      receipt += `  x${item.qty}    ${formatCurrency(item.price * item.qty)}\n`;
    });
    
    receipt += '--------------------------------\n';
    receipt += `TOTAL: ${formatCurrency(sale.total_amount)}\n`;
    receipt += `Payment: ${sale.payment_method || 'cash'}\n`;
    
    if (amountPaid > 0) {
      receipt += `Paid: ${formatCurrency(amountPaid)}\n`;
      receipt += `Change: ${formatCurrency(change)}\n`;
    }
    
    receipt += '================================\n';
    receipt += 'Visit us again!\n';
    
    return receipt;
  }

  server = expressApp.listen(3000, () => {
    console.log('Print server running on port 3000');
  });
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 400,
    height: 300,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  mainWindow.loadFile('index.html');
  mainWindow.hide();
}

app.whenReady().then(() => {
  createWindow();
  createServer();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    if (server) server.close();
    app.quit();
  }
});