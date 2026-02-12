# Changelog

## [2.0.0] - 2024-01-15

### Added
- Modern UI with real-time status monitoring
- System tray integration for background operation
- Health check endpoint (`/health`)
- List printers endpoint (`/printers`)
- Test print functionality with button in UI
- Preload script for secure IPC communication
- Better error handling and logging
- CORS support with dedicated middleware
- Support for customer name in receipts
- Configurable footer text
- Print counter tracking
- Real-time printer status updates
- Notification system for print results
- Development mode with DevTools
- Comprehensive README documentation
- Test script for API verification

### Changed
- Updated to Electron 28.x (stable version)
- Improved package.json with better metadata
- Enhanced receipt formatting with better alignment
- Better error messages and user feedback
- Modernized UI with gradient design
- Improved security with context isolation
- Updated dependencies to latest stable versions

### Fixed
- CORS issues with web app integration
- Printer connection error handling
- Window close behavior (minimize to tray)
- Port conflict detection
- USB printer detection reliability

### Security
- Enabled context isolation
- Removed nodeIntegration from renderer
- Added preload script for safe IPC
- Improved input validation

## [1.0.0] - Initial Release

### Added
- Basic thermal printer support
- Express server for print requests
- Simple Electron window
- ESC/POS printing functionality
