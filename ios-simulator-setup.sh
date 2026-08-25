#!/bin/bash

# ─────────────────────────────────────────────
# iOS Simulator Setup Script
# Run these commands after installing Xcode from App Store
# ─────────────────────────────────────────────

echo "iOS Simulator Setup Guide"
echo "=================================="

# Step 1: Verify Xcode installation
echo "Verify Xcode installation:"
echo "   xcode-select -p"
echo "   Should output: /Applications/Xcode.app/Contents/Developer"
echo ""

# Step 2: Accept Xcode license
echo "Accept Xcode license (if needed):"
echo "   sudo xcodebuild -license accept"
echo ""

# Step 3: List available simulators
echo "  List all iOS Simulators:"
echo "   xcrun simctl list devices"
echo ""

# Step 4: Boot a simulator
echo " Boot iPhone 15 Simulator:"
echo "   xcrun simctl boot \"iPhone 15\""
echo ""

# Step 5: Open Simulator app
echo "Open Simulator app:"
echo "   open -a Simulator"
echo ""

# Step 6: Install Salesforce app (optional)
echo "Install Salesforce app in simulator:"
echo "   # Download Salesforce app .app file"
echo "   # Drag & drop into simulator"
echo "   # OR use: xcrun simctl install booted /path/to/Salesforce.app"
echo ""

# Step 7: Start our tests
echo " Run iOS Mobile Tests:"
echo "   npm run test:native      # Native iOS app"
echo "   npm run test:mobile-web  # Safari on iOS"
echo ""

echo Ready for iOS testing!"
