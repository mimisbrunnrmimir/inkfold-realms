# Getting Inkfold Realms into the app stores (later)

Nothing has been submitted. This note explains what's already ready and what the steps will be when you want to publish.

## What's already ready
- The game is one web page that works offline once loaded (the service worker caches it), so it can be wrapped as an app without rewriting it.
- On phones it plays like a mobile game: touch controls, full-screen panels with a big ✕, the phone Back button closes panels, it adjusts graphics quality to the phone's speed, and it pauses drawing when the app is in the background.
- It respects phone notches and rounded corners (safe areas), blocks pinch-zoom, and has a home-screen name, colour and icon.
- The web app manifest (name, icons, full screen, landscape) is in place, which is what Google's wrapper reads.

## Google Play (Android)
1. Easiest route: **Trusted Web Activity** (Google's tool "Bubblewrap", or the free website PWABuilder.com). It wraps the GitHub Pages site into an Android app bundle (.aab) in a few minutes.
2. Alternative: **Capacitor** (free, from Ionic). It packs the page *inside* the app, so it works with no internet connection; multiplayer still needs the internet.
3. Costs: a Google Play developer account is a **one-time $25** fee.
4. New personal accounts must run a closed test (currently 12 testers for 14 days) before the first public release. You'll also need screenshots, a privacy policy page and a content rating questionnaire.

## Apple App Store (iPhone/iPad)
1. Use **Capacitor** to wrap the page into an iOS app. Building it needs a Mac with Xcode, or a cloud build service.
2. Costs: the Apple Developer Program is **$99 per year**.
3. Apple rejects apps that are "just a website", so it helps that the game is bundled inside the app, works offline and has native-feeling touch controls. Expect a review that takes a day or two, and possibly a round of questions.

## Things to sort out before submitting
- Make a privacy policy page (multiplayer shares hero names and chat between players).
- Make an app icon at 1024×1024 and store screenshots for phone and tablet.
- Decide whether chat needs a report or mute button. Both stores like moderation tools for games with player chat.
- Saves currently live in the browser. An app has its own separate save storage, like the Windows app does.
