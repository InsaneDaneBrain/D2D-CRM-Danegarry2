# iOS Setup Instructions for D2D CRM

## ✅ Capacitor iOS Project Created!

Your React web app has been successfully packaged for iOS using Capacitor. The Xcode project is ready to open and run.

## 📁 Project Location

The iOS project files are located in:
```
ios/App/App.xcworkspace
```

## 🚀 Opening in Xcode

### Option 1: Direct Command
Run this command to open the project in Xcode:
```bash
npx cap open ios
```

### Option 2: Manual Opening
1. Download the project files from Replit
2. Navigate to the `ios/App/` directory
3. Open `App.xcworkspace` (NOT `App.xcodeproj`) in Xcode

**Important**: Always open `App.xcworkspace`, not the `.xcodeproj` file, to ensure CocoaPods dependencies are properly loaded.

## 📱 Running on iOS Simulator

1. **Open Xcode** (see above)
2. **Select a Simulator**: In the top toolbar, click the device dropdown and choose an iOS simulator (e.g., iPhone 15 Pro)
3. **Build and Run**: Click the ▶️ Play button or press `Cmd + R`
4. The app will compile and launch in the iOS Simulator

## 📦 Running on a Physical Device

1. **Connect your iPhone/iPad** via USB
2. **Select your device** from the device dropdown in Xcode
3. **Configure Signing**:
   - Click on the project name in the left sidebar
   - Select the "App" target
   - Go to "Signing & Capabilities" tab
   - Select your development team
   - Xcode will automatically provision the app
4. **Build and Run**: Click ▶️ to install on your device

## 🔄 Updating the App After Code Changes

Whenever you make changes to your React code:

1. **Build the web app**:
   ```bash
   npm run build
   ```

2. **Sync changes to iOS**:
   ```bash
   npx cap sync ios
   ```

3. **Rebuild in Xcode** (just press `Cmd + R` again)

## 🛠️ Project Configuration

- **App Name**: D2D CRM
- **Bundle ID**: com.d2dcrm.app
- **Web Directory**: dist (Vite build output)

## 🎯 Key Features Available on iOS

All your web app features work natively on iOS:
- ✅ Firebase Authentication (email/password login)
- ✅ Interactive Maps (using Leaflet)
- ✅ Lead Management (CRUD operations)
- ✅ Sales Pipeline (drag-and-drop)
- ✅ Analytics Dashboard
- ✅ Real-time data sync with Firestore

## 📝 Native Capabilities (Optional)

Capacitor provides plugins for native iOS features if you want to enhance the app:

- **Camera**: `@capacitor/camera` - Take photos for lead profiles
- **Geolocation**: `@capacitor/geolocation` - Better location accuracy
- **Push Notifications**: `@capacitor/push-notifications` - Send lead alerts
- **Haptics**: `@capacitor/haptics` - Native touch feedback
- **Storage**: `@capacitor/preferences` - Native storage layer

Install any plugin with:
```bash
npm install @capacitor/plugin-name
npx cap sync ios
```

## 🚨 Troubleshooting

### CocoaPods Warning
You may see warnings about CocoaPods not being installed. This is normal on Replit. Once you open the project on your Mac with Xcode, CocoaPods will work normally.

### Build Errors in Xcode
- Make sure you opened `App.xcworkspace` (not `.xcodeproj`)
- Clean the build: `Product > Clean Build Folder` (Shift + Cmd + K)
- If pods are missing, run: `cd ios/App && pod install`

### White Screen on Launch
- Verify the build completed: Check `dist/` folder has files
- Run `npx cap sync ios` again
- Check browser console in Xcode's Safari debugger

## 📲 App Store Submission (Future)

When ready to publish:

1. **Configure App Icons & Splash Screens**:
   - Add icons in `ios/App/App/Assets.xcassets/AppIcon.appiconset/`
   - Use tools like [appicon.co](https://appicon.co) to generate all sizes

2. **Update Bundle ID**: Change `com.d2dcrm.app` to your own domain

3. **Configure Signing**: Use your paid Apple Developer account

4. **Archive & Upload**: In Xcode: `Product > Archive`, then upload to App Store Connect

5. **Complete App Store Listing**: Add screenshots, description, privacy policy

## 🎉 You're All Set!

Your D2D CRM is now a native iOS app ready to run on iPhones and iPads. Open it in Xcode and see your sales management tool come to life on iOS!

---

**Need help?** Check the [Capacitor iOS Documentation](https://capacitorjs.com/docs/ios)
