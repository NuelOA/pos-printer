# Kwikbi Print Server

Local thermal printer server for Kwikbi POS system. This Electron app runs on your local machine and handles printing to ESC/POS compatible thermal printers.

## Features

- 🖨️ ESC/POS thermal printer support
- 🔌 USB printer connection
- 🌐 REST API for print requests
- 📊 Real-time printer status monitoring
- 🧪 Built-in test print functionality
- 🎨 Modern UI with status indicators
- 🔔 System tray integration
- 🚀 Cross-platform (Windows, macOS, Linux)

## Installation

### Prerequisites

- Node.js 16+ installed
- USB thermal printer (ESC/POS compatible)

### Setup

```bash
# Install dependencies
npm install

# Run in development mode
npm start

# Build for production
npm run build

# Build for specific platform
npm run build:mac    # macOS
npm run build:win    # Windows
npm run build:linux  # Linux
```

## Usage

### Starting the Server

1. Connect your thermal printer via USB
2. Launch the Kwikbi Print Server app
3. Click "Test Print" to verify printer connection
4. The server runs on `http://localhost:3000`

### API Endpoints

#### Health Check
```bash
GET http://localhost:3000/health
```

Response:
```json
{
  "status": "running",
  "printer": {
    "connected": true,
    "lastError": null,
    "printCount": 5
  },
  "uptime": 3600,
  "version": "2.0.0"
}
```

#### List Printers
```bash
GET http://localhost:3000/printers
```

#### Test Print
```bash
POST http://localhost:3000/test-print
```

#### Print Receipt
```bash
POST http://localhost:3000/print
Content-Type: application/json

{
  "sale": {
    "sale_id": "SALE-001",
    "created_at": "2024-01-15T10:30:00Z",
    "items": [
      {
        "product_name": "Product A",
        "qty": 2,
        "price": 10.50
      }
    ],
    "total_amount": 21.00,
    "payment_method": "Cash"
  },
  "storeName": "My Store",
  "soldBy": "John Doe",
  "amountPaid": 25.00,
  "change": 4.00,
  "currency": "GHS",
  "address": "123 Main St, City",
  "phone": "+233 123 456 789",
  "footer": "Thank you for your purchase!"
}
```

### Integration with Web App

```javascript
// Example: Print receipt from your web app
async function printReceipt(saleData) {
  try {
    const response = await fetch('http://localhost:3000/print', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        sale: saleData,
        storeName: 'My Store',
        soldBy: 'Cashier Name',
        amountPaid: 100,
        change: 10,
        currency: 'GHS',
        address: '123 Main Street',
        phone: '+233 123 456 789'
      })
    });
    
    const result = await response.json();
    if (result.success) {
      console.log('Print successful!');
    } else {
      console.error('Print failed:', result.error);
    }
  } catch (error) {
    console.error('Connection error:', error);
  }
}
```

## Supported Printers

This server supports ESC/POS compatible thermal printers, including:

- Epson TM series
- Star Micronics
- Bixolon
- Citizen
- Custom VKP80
- And many other ESC/POS compatible printers

## Troubleshooting

### Printer Not Found

1. Ensure printer is connected via USB
2. Check printer is powered on
3. Verify printer drivers are installed
4. Try unplugging and reconnecting the printer
5. Check USB cable connection

### Permission Issues (Linux)

On Linux, you may need to add your user to the `lp` group:

```bash
sudo usermod -a -G lp $USER
```

Then log out and log back in.

### Port Already in Use

If port 3000 is already in use, you can change it by setting the PORT environment variable:

```bash
PORT=3001 npm start
```

### macOS Security

On macOS, you may need to grant permissions:
1. System Preferences → Security & Privacy
2. Allow the app to access USB devices

## Development

### Project Structure

```
pos_printer/
├── main.js          # Electron main process
├── preload.js       # Preload script for IPC
├── renderer.js      # Renderer process logic
├── index.html       # UI markup
├── styles.css       # UI styles
├── package.json     # Dependencies and build config
└── README.md        # This file
```

### Building

The app uses `electron-builder` for packaging:

```bash
# Build for all platforms
npm run build:all

# Output will be in dist/ folder
```

## License

MIT

## Support

For issues or questions, please contact support or create an issue in the repository.
