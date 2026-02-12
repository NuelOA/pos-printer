# Kwikbi Print Server - Features

## Core Features

### 🖨️ Thermal Printer Support
- Full ESC/POS command support
- USB printer connectivity
- Auto-detection of connected printers
- Support for major thermal printer brands (Epson, Star, Bixolon, etc.)

### 🌐 REST API
- Simple HTTP endpoints for printing
- CORS enabled for web app integration
- JSON-based request/response
- Health check and status monitoring

### 📊 Real-Time Monitoring
- Live printer connection status
- Print job counter
- Error tracking and display
- Server uptime monitoring

### 🎨 Modern User Interface
- Clean, intuitive design
- Real-time status updates
- Test print functionality
- System tray integration
- Minimize to tray support

### 🔒 Security
- Context isolation enabled
- Secure IPC communication
- Input validation
- No remote code execution

### 🚀 Performance
- Fast print job processing
- Efficient USB communication
- Low memory footprint
- Background operation support

## API Endpoints

### GET /health
Returns server and printer status
```json
{
  "status": "running",
  "printer": {
    "connected": true,
    "lastError": null,
    "printCount": 10
  },
  "uptime": 3600,
  "version": "2.0.0"
}
```

### GET /printers
Lists all connected USB printers
```json
{
  "success": true,
  "printers": [
    {
      "id": 0,
      "vendorId": 1234,
      "productId": 5678
    }
  ]
}
```

### POST /test-print
Prints a test receipt
```json
{
  "success": true,
  "message": "Test print completed"
}
```

### POST /print
Prints a sales receipt with full customization

## Receipt Features

### Header Section
- Store name (large, bold)
- Store address
- Phone number
- Custom footer message

### Receipt Details
- Receipt number
- Date and time
- Cashier name
- Customer name (optional)
- Voucher information (optional)

### Items Section
- Product name
- Quantity
- Unit price
- Line total
- Automatic formatting

### Totals Section
- Subtotal
- Total amount (large, bold)
- Payment method
- Amount paid
- Change given

### Footer
- Custom thank you message
- Auto-cut after printing
- Proper paper feed

## Customization Options

### Receipt Layout
- Configurable text alignment
- Adjustable font sizes
- Bold/underline styling
- Custom spacing

### Store Information
- Store name
- Address
- Phone number
- Logo support (planned)

### Currency
- Configurable currency symbol
- Automatic decimal formatting
- Multi-currency support

### Language
- UTF-8 character support
- International character sets
- Custom text messages

## Platform Support

### Windows
- Windows 10/11
- USB printer drivers
- NSIS installer
- Portable executable option

### macOS
- macOS 10.13+
- DMG installer
- Code signing ready
- Gatekeeper compatible

### Linux
- Ubuntu 18.04+
- Debian-based distros
- AppImage format
- DEB package

## Development Features

### Developer Tools
- DevTools in development mode
- Console logging
- Error tracking
- Request/response logging

### Testing
- Test print functionality
- API test script included
- Health check endpoint
- Printer detection test

### Building
- Cross-platform builds
- Automated packaging
- Icon customization
- Version management

## Planned Features

### Coming Soon
- [ ] Logo printing support
- [ ] Multiple printer support
- [ ] Print queue management
- [ ] Receipt preview
- [ ] Custom receipt templates
- [ ] Barcode printing
- [ ] QR code printing
- [ ] Network printer support
- [ ] Print history
- [ ] Auto-update functionality

### Under Consideration
- [ ] Web-based configuration
- [ ] Receipt designer UI
- [ ] Cloud backup of receipts
- [ ] Email receipt option
- [ ] SMS receipt option
- [ ] Multi-language UI
- [ ] Dark mode
- [ ] Print scheduling

## Technical Specifications

### Dependencies
- Electron 28.x
- Express 4.x
- escpos 3.x
- Node.js 16+

### System Requirements
- RAM: 100MB minimum
- Disk: 200MB for installation
- USB port for printer
- Network: Optional (for web app integration)

### Performance
- Startup time: < 3 seconds
- Print time: 1-2 seconds per receipt
- Memory usage: ~80MB idle
- CPU usage: < 5% idle, < 20% printing

### Compatibility
- ESC/POS protocol
- USB 2.0/3.0
- 58mm and 80mm paper widths
- Thermal printers only (no impact printers)

## Integration

### Web Applications
- Simple REST API
- CORS enabled
- JSON format
- Error handling

### Desktop Applications
- HTTP client integration
- Local server communication
- No authentication required (local only)

### Mobile Applications
- Same REST API
- Must be on same network
- CORS support included

## Support

### Documentation
- README.md - Overview
- SETUP.md - Installation guide
- FEATURES.md - This file
- CHANGELOG.md - Version history

### Examples
- test-print.js - API test script
- Integration examples in README
- Sample receipt data

### Troubleshooting
- Common issues documented
- Platform-specific guides
- Error message reference
- Community support
