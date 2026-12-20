# Next stop London

Live London bus, Underground and train arrivals on a map, as an app you can install on your phone.

- **Buses:** type a route number and the stop code (the letter on the stop flag, e.g. KA, or the 5-digit code on the sign) to jump straight to arrivals. Or search a route (e.g. 73) to see its buses on the map, or find stops by name, near you, or by tapping the map.
- **Underground:** type a station name, or pick a line and then a station, for a departure board by platform.
- **Trains:** Overground, Elizabeth line, DLR and Tram. Type a station name or pick a line.

Data: Transport for London Unified API (Powered by TfL Open Data). Vehicle positions on the map are estimated from predicted arrival times.

## Install on your phone

Open the GitHub Pages link for this repository, then:

- **iPhone (Safari):** Share → Add to Home Screen
- **Android (Chrome):** ⋮ menu → Install app / Add to Home screen

## iPhone app

The `ios/` folder is the App Store version, built with Capacitor. It adds arrival notifications on top of the web app. See [APP_STORE.md](APP_STORE.md) for how to build it on a Mac and submit it.

```sh
npm install
npm run ios   # copies the web app into ios/ and opens Xcode
```

Help: [support.html](support.html) · Privacy: [privacy.html](privacy.html)
