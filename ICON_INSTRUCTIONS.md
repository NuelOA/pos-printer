# Icon Instructions

The app will run without icons, but for a professional look, you should add them.

## Required Icon Files

### For Development/Testing
- `icon.png` - 512x512 PNG (optional, for window and tray icon)

### For Production Builds
- `icon.icns` - macOS icon file
- `icon.ico` - Windows icon file
- `icon.png` - 512x512 PNG for Linux

## Creating Icons

### Option 1: Use an Online Tool
1. Create or find a 512x512 PNG image
2. Use a tool like:
   - https://cloudconvert.com/png-to-icns (for macOS)
   - https://cloudconvert.com/png-to-ico (for Windows)
   - https://www.icoconverter.com/

### Option 2: Use electron-icon-builder
```bash
npm install -g electron-icon-builder
electron-icon-builder --input=./icon-source.png --output=./
```

### Option 3: Manual Creation

#### macOS (.icns)
```bash
# Install iconutil (comes with Xcode)
mkdir icon.iconset
sips -z 16 16     icon.png --out icon.iconset/icon_16x16.png
sips -z 32 32     icon.png --out icon.iconset/icon_16x16@2x.png
sips -z 32 32     icon.png --out icon.iconset/icon_32x32.png
sips -z 64 64     icon.png --out icon.iconset/icon_32x32@2x.png
sips -z 128 128   icon.png --out icon.iconset/icon_128x128.png
sips -z 256 256   icon.png --out icon.iconset/icon_128x128@2x.png
sips -z 256 256   icon.png --out icon.iconset/icon_256x256.png
sips -z 512 512   icon.png --out icon.iconset/icon_256x256@2x.png
sips -z 512 512   icon.png --out icon.iconset/icon_512x512.png
sips -z 1024 1024 icon.png --out icon.iconset/icon_512x512@2x.png
iconutil -c icns icon.iconset
rm -rf icon.iconset
```

#### Windows (.ico)
Use ImageMagick:
```bash
convert icon.png -define icon:auto-resize=256,128,96,64,48,32,16 icon.ico
```

## Icon Design Tips

1. **Simple and Clear** - Icons should be recognizable at small sizes
2. **Square Format** - Use a square canvas (512x512 recommended)
3. **Transparent Background** - Use PNG with transparency
4. **High Contrast** - Ensure visibility on light and dark backgrounds
5. **Printer Theme** - Consider using a printer icon or receipt icon

## Suggested Icon Ideas

- 🖨️ Printer icon
- 📄 Receipt icon
- 🏪 Store/POS icon
- Combination of printer + receipt
- Your brand logo

## Quick Start (No Icon)

The app works perfectly without icons! The icon files are optional:
- Window will use default Electron icon
- Tray icon will be skipped if not found
- Builds will use default icons

To run without icons:
```bash
npm start
```

## Adding Icons Later

1. Create your icon files (icon.png, icon.icns, icon.ico)
2. Place them in the pos_printer directory
3. Rebuild the app: `npm run build`

The app will automatically detect and use them if present.
