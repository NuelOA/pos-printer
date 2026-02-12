# Setup Guide for Kwikbi Print Server

## Quick Start

### 1. Install Dependencies

```bash
cd pos_printer
npm install
```

### 2. Connect Your Printer

- Connect your ESC/POS thermal printer via USB
- Ensure the printer is powered on
- Install any required printer drivers for your OS

### 3. Run the Application

```bash
# Development mode (with DevTools)
npm run dev

# Production mode
npm start
```

### 4. Test the Printer

- Click the "Test Print" button in the app window
- Or run the test script: `node test-print.js`

## Platform-Specific Setup

### Windows

1. Install printer drivers from manufacturer
2. Connect printer via USB
3. Run the app as Administrator (first time only)
4. Allow firewall access when prompted

### macOS

1. Install printer drivers if required
2. Grant USB device access:
   - System Preferences → Security & Privacy
   - Allow the app when prompted
3. You may need to allow the app in Gatekeeper

### Linux (Ubuntu/Debian)

1. Install required packages:
```bash
sudo apt-get install build-essential libudev-dev
```

2. Add user to dialout and lp groups:
```bash
sudo usermod -a -G dialout $USER
sudo usermod -a -G lp $USER
```

3. Log out and log back in

4. Create udev rule for USB access:
```bash
sudo nano /etc/udev/rules.d/99-escpos.rules
```

Add:
```
SUBSYSTEM=="usb", ATTRS{idVendor}=="XXXX", ATTRS{idProduct}=="YYYY", MODE="0666"
```
(Replace XXXX and YYYY with your printer's vendor and product IDs)

5. Reload udev rules:
```bash
sudo udevadm control --reload-rules
sudo udevadm trigger
```

## Building Executables

### Build for Current Platform

```bash
npm run build
```

Output will be in `dist/` folder.

### Build for Specific Platform

```bash
# macOS
npm run build:mac

# Windows
npm run build:win

# Linux
npm run build:linux

# All platforms
npm run build:all
```

## Configuration

### Change Server Port

Edit `main.js` or set environment variable:

```bash
PORT=3001 npm start
```

### Customize Receipt Format

Edit the print formatting in `main.js` in the `/print` endpoint handler.

## Troubleshooting

### Printer Not Detected

1. Check USB connection
2. Verify printer is powered on
3. Try different USB port
4. Check printer drivers are installed
5. Run `npm run start` and check console for errors

### Permission Denied (Linux)

```bash
# Check current groups
groups

# Should include 'lp' and 'dialout'
# If not, add them:
sudo usermod -a -G lp,dialout $USER

# Log out and back in
```

### Port Already in Use

```bash
# Find process using port 3000
lsof -i :3000  # macOS/Linux
netstat -ano | findstr :3000  # Windows

# Kill the process or use different port
PORT=3001 npm start
```

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Rebuild native modules
npm rebuild
```

## Integration with Web App

### Frontend Configuration

Update your web app to point to the print server:

```javascript
const PRINT_SERVER_URL = 'http://localhost:3000';

async function printReceipt(saleData) {
  try {
    const response = await fetch(`${PRINT_SERVER_URL}/print`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        sale: saleData,
        storeName: 'Your Store Name',
        soldBy: 'Cashier Name',
        currency: 'GHS',
        // ... other fields
      })
    });
    
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Print error:', error);
    throw error;
  }
}
```

### Check Server Status

```javascript
async function checkPrintServer() {
  try {
    const response = await fetch(`${PRINT_SERVER_URL}/health`);
    const status = await response.json();
    return status.printer.connected;
  } catch (error) {
    return false;
  }
}
```

## Production Deployment

### For End Users

1. Build the executable for target platform
2. Distribute the installer from `dist/` folder
3. Provide setup instructions
4. Include printer driver links if needed

### Auto-Start on Boot (Optional)

#### Windows
- Copy shortcut to: `C:\Users\[Username]\AppData\Roaming\Microsoft\Windows\Start Menu\Programs\Startup`

#### macOS
- System Preferences → Users & Groups → Login Items
- Add the app

#### Linux
- Create desktop entry in `~/.config/autostart/`

## Support

For issues:
1. Check the console logs in the app
2. Run test script: `node test-print.js`
3. Verify printer works with other software
4. Check firewall/antivirus settings
5. Review the troubleshooting section above

## Next Steps

- Customize receipt layout in `main.js`
- Add your store logo (requires image processing)
- Configure auto-start on boot
- Set up multiple printer support
- Add receipt preview feature
