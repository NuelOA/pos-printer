# Deployment Checklist

## Pre-Deployment

### Code Preparation
- [ ] Update version in package.json
- [ ] Update CHANGELOG.md with new features
- [ ] Test all API endpoints
- [ ] Test on target platforms
- [ ] Review and update documentation
- [ ] Check for security vulnerabilities: `npm audit`

### Assets
- [ ] Create icon.png (512x512)
- [ ] Create icon.icns (macOS)
- [ ] Create icon.ico (Windows)
- [ ] Add app screenshots for documentation
- [ ] Prepare installer backgrounds (optional)

### Testing
- [ ] Test print functionality
- [ ] Test on different printer models
- [ ] Test error handling
- [ ] Test system tray functionality
- [ ] Test minimize/restore behavior
- [ ] Test auto-start (if enabled)
- [ ] Run test script: `node test-print.js`

## Building

### Install Dependencies
```bash
npm install
```

### Build for All Platforms
```bash
npm run build:all
```

### Build for Specific Platform
```bash
# macOS
npm run build:mac

# Windows
npm run build:win

# Linux
npm run build:linux
```

## Post-Build

### Verify Builds
- [ ] Check dist/ folder for installers
- [ ] Test installers on clean machines
- [ ] Verify app launches correctly
- [ ] Test printer connection after install
- [ ] Check file permissions
- [ ] Verify code signing (if applicable)

### macOS Specific
- [ ] Test DMG installer
- [ ] Verify app bundle structure
- [ ] Test on different macOS versions
- [ ] Check Gatekeeper compatibility
- [ ] Test USB permissions prompt

### Windows Specific
- [ ] Test NSIS installer
- [ ] Test portable version
- [ ] Verify Windows Defender doesn't flag
- [ ] Test on Windows 10 and 11
- [ ] Check firewall prompts

### Linux Specific
- [ ] Test AppImage
- [ ] Test DEB package
- [ ] Verify dependencies
- [ ] Test on Ubuntu/Debian
- [ ] Check udev rules

## Distribution

### Package Files
- [ ] Installer files from dist/
- [ ] README.md
- [ ] SETUP.md
- [ ] QUICK_REFERENCE.md
- [ ] LICENSE file
- [ ] Printer driver links (if needed)

### Documentation
- [ ] Installation guide
- [ ] User manual
- [ ] Troubleshooting guide
- [ ] API documentation
- [ ] Integration examples

### Release Notes
- [ ] Version number
- [ ] Release date
- [ ] New features
- [ ] Bug fixes
- [ ] Breaking changes
- [ ] Upgrade instructions

## Deployment Methods

### Direct Download
1. Upload installers to file server
2. Create download page
3. Add version information
4. Include checksums (SHA256)

### GitHub Release
1. Create new release tag
2. Upload build artifacts
3. Write release notes
4. Mark as latest release

### Auto-Update (Future)
1. Configure update server
2. Sign builds
3. Test update mechanism
4. Set update channel

## Post-Deployment

### Monitoring
- [ ] Monitor error reports
- [ ] Track installation success rate
- [ ] Collect user feedback
- [ ] Monitor printer compatibility
- [ ] Track API usage patterns

### Support
- [ ] Set up support channel
- [ ] Create FAQ document
- [ ] Prepare troubleshooting scripts
- [ ] Document common issues
- [ ] Create video tutorials (optional)

### Updates
- [ ] Plan update schedule
- [ ] Monitor for security issues
- [ ] Track feature requests
- [ ] Plan next version features

## Rollback Plan

### If Issues Occur
1. Keep previous version available
2. Document rollback procedure
3. Communicate with users
4. Fix issues in new version
5. Test thoroughly before re-release

## Security Checklist

- [ ] No hardcoded credentials
- [ ] Input validation on all endpoints
- [ ] CORS properly configured
- [ ] No remote code execution
- [ ] Dependencies up to date
- [ ] No known vulnerabilities
- [ ] Secure IPC communication
- [ ] Context isolation enabled

## Performance Checklist

- [ ] Startup time < 5 seconds
- [ ] Memory usage < 150MB
- [ ] Print time < 3 seconds
- [ ] No memory leaks
- [ ] Efficient USB communication
- [ ] Proper error recovery

## Compliance

- [ ] License file included
- [ ] Third-party licenses documented
- [ ] Privacy policy (if collecting data)
- [ ] Terms of service (if applicable)
- [ ] GDPR compliance (if applicable)

## Version Control

### Git Tags
```bash
git tag -a v2.0.0 -m "Release version 2.0.0"
git push origin v2.0.0
```

### Changelog Update
```bash
# Update CHANGELOG.md with release notes
git add CHANGELOG.md
git commit -m "Update changelog for v2.0.0"
git push
```

## Final Checks

- [ ] All tests passing
- [ ] Documentation complete
- [ ] Builds successful
- [ ] Installers tested
- [ ] Release notes written
- [ ] Support ready
- [ ] Backup of previous version
- [ ] Rollback plan ready

## Launch

1. Upload installers
2. Publish release notes
3. Update documentation site
4. Announce to users
5. Monitor for issues
6. Respond to feedback
7. Plan next iteration

---

**Remember:** Always test on clean machines before releasing to users!
