# Quick Reference Card

## Installation

```bash
npm install
npm start
```

## API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/health` | GET | Check server status |
| `/printers` | GET | List connected printers |
| `/test-print` | POST | Test printer connection |
| `/print` | POST | Print receipt |

## Print Request Example

```javascript
POST http://localhost:3000/print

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
  "currency": "GHS"
}
```

## Common Commands

```bash
# Start server
npm start

# Development mode
npm run dev

# Build for current platform
npm run build

# Build for all platforms
npm run build:all

# Test print
node test-print.js
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Printer not found | Check USB connection, restart app |
| Port in use | Change PORT in .env or kill process |
| Permission denied | Add user to lp/dialout groups (Linux) |
| Build fails | Run `npm rebuild` |

## File Structure

```
pos_printer/
├── main.js          # Main process
├── preload.js       # IPC bridge
├── renderer.js      # UI logic
├── index.html       # UI markup
├── styles.css       # UI styles
├── package.json     # Config
└── README.md        # Documentation
```

## Environment Variables

```bash
PORT=3000              # Server port
NODE_ENV=production    # Environment
LOG_LEVEL=info         # Logging level
```

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Cmd/Ctrl + Q | Quit application |
| Cmd/Ctrl + H | Hide window |
| Cmd/Ctrl + R | Reload (dev mode) |

## Support

- Check logs in app console
- Run test script: `node test-print.js`
- Review SETUP.md for detailed help
- Check FEATURES.md for capabilities
