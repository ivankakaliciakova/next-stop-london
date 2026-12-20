# Putting Next stop London on the App Store

Everything in this repository is ready for an iPhone build. What's left needs your own Apple account. You can build on a Mac (steps 1 to 5), or let GitHub build it for you with no Mac (see "No Mac? Let GitHub build it").

## What you need

- An **Apple Developer Program** membership (about £79 a year): developer.apple.com/programs → Enroll.
- A **Mac** with **Xcode** (free from the Mac App Store).
- **Node.js 24** or newer (nodejs.org) and **git**.
- An iPhone to try it on before you submit.

## 1. Build the app on your Mac

```sh
git clone https://github.com/ivankakaliciakova/next-stop-london.git
cd next-stop-london
npm install
npm run ios
```

`npm run ios` copies the app into the iPhone project and opens it in Xcode.

## 2. Sign it with your account

In Xcode, click **App** in the left sidebar, then the **App** target → **Signing & Capabilities**:

1. Tick **Automatically manage signing** and choose your **Team**.
2. **Bundle Identifier** is `com.nextstoplondon.app`. If Xcode says it's taken, change it to something unique, such as `com.yourname.nextstoplondon`. Use the same one in App Store Connect (step 4).

## 3. Try it on your iPhone

Plug in your iPhone, pick it at the top of Xcode and press ▶. The first time, the phone asks you to turn on **Developer Mode** (Settings → Privacy & Security → Developer Mode) and restart.

Check that:
- Live times load on Buses, Underground and Trains.
- **My location** asks for permission and finds the nearest stop.
- Tapping a bus or train time asks to send notifications, then the alert arrives 2 minutes before.
- **☆ Save** puts the stop at the top of its tab.

## 4. Create the app in App Store Connect

appstoreconnect.apple.com → **Apps** → **+** → **New App**:

| Field | Value |
|---|---|
| Platform | iOS |
| Name | Next stop London (if taken: "Next stop London: Live Times") |
| Primary language | English (U.K.) |
| Bundle ID | the one from step 2 |
| SKU | nextstoplondon1 |

## 5. Upload the build

In Xcode, set the device at the top to **Any iOS Device**, then **Product → Archive**. When the Organizer opens: **Distribute App → App Store Connect → Upload**. After about 15 minutes the build shows up in App Store Connect under **TestFlight**, and you can pick it on the app's version page.

For each later update, raise **Build** (and **Version** for a visible change) in the App target's **General** tab before archiving.

## No Mac? Let GitHub build it

The repository can build the app on GitHub's own Macs and upload it straight to your App Store Connect account. You only need a web browser. A computer (Windows is fine) makes step 5 easier than a phone.

### 1. Join the Apple Developer Program
developer.apple.com/programs → **Enroll**. Approval can take a day or two.

### 2. Register the app's ID
developer.apple.com/account → **Certificates, IDs & Profiles** → **Identifiers** → **+** → **App IDs** → **App** → Continue.
- Description: `Next stop London`
- Bundle ID: **Explicit**, `com.nextstoplondon.app`. If it's taken, use something like `com.yourname.nextstoplondon`, and tell Claude so the project can be changed to match.
- Leave the capabilities as they are → **Continue** → **Register**.

### 3. Create the app in App Store Connect
Same as "4. Create the app in App Store Connect" above, picking the Bundle ID from step 2.

### 4. Note your Team ID
developer.apple.com/account → **Membership details** → **Team ID** (10 letters and numbers).

### 5. Make an App Store Connect API key
appstoreconnect.apple.com → **Users and Access** → **Integrations** → **App Store Connect API** (request access the first time) → **Team Keys** → **+**.
- Name: `GitHub build`
- Access: **Admin**. Apple needs this to create the signing certificate for you.
- **Generate**, then note the **Key ID** and the **Issuer ID** (shown above the list of keys).
- **Download API Key**. You get a file called `AuthKey_XXXXXXXX.p8` and can only download it once. Keep it private: anyone who has it can upload apps to your account. Never paste it into a chat, an email or an issue.

### 6. Give the key to GitHub (privately)
github.com/ivankakaliciakova/next-stop-london → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**. Add these four:

| Name | Value |
|---|---|
| `APPLE_TEAM_ID` | your Team ID from step 4 |
| `ASC_KEY_ID` | the Key ID from step 5 |
| `ASC_ISSUER_ID` | the Issuer ID from step 5 |
| `ASC_KEY_P8` | everything inside the `.p8` file, opened in a text editor (Notepad, TextEdit), from `-----BEGIN PRIVATE KEY-----` to `-----END PRIVATE KEY-----` |

GitHub stores secrets encrypted. Nobody, including you, can read them back afterwards, and they never show in the build logs.

### 7. Build
github.com/ivankakaliciakova/next-stop-london → **Actions** → **Build iPhone app** → **Run workflow** → **Run workflow**. (If GitHub asks you to enable Actions first, do that.)

It takes about 10 to 20 minutes. A green tick means the build is uploaded; it appears in App Store Connect under **TestFlight** about 15 minutes later. A red cross: open the run, copy the red error lines (they never contain your key) and send them to Claude.

### 8. Try it, then submit
- Install **TestFlight** from the App Store on your iPhone. In App Store Connect → your app → **TestFlight**, add yourself under **Internal Testing**, then open the invite on your phone.
- When you're happy: App Store Connect → your app → the **1.0** version page → pick the build, add the screenshots and the listing text below → **Add for Review** → **Submit**.

Every time you want to send a new version, run the build again (step 7). Each run gets a new build number by itself.

If the key is ever shared by mistake, revoke it in App Store Connect (Users and Access → Integrations) and make a new one.

## The store listing (ready to paste)

**Subtitle** (30 characters max):
> Live buses, Tube and trains

**Promotional text**:
> Your next bus or train in one tap. Save the stops you use every day and get a heads-up 2 minutes before it arrives.

**Description**:
> Next stop London shows live arrival times for London buses, the Underground, Overground, Elizabeth line, DLR and trams, all on a map.
>
> BUSES
> • Type a route number and the stop code from the stop flag (like KA), or the 5-digit code on the sign, to jump straight to your stop.
> • See every bus on a route on the map and on a line diagram.
> • Tap My location to find the nearest stop, how far it is to walk, and the next buses.
>
> UNDERGROUND AND TRAINS
> • Type a station or pick a line, then see departures by platform.
> • Line diagrams show every station and where each train is.
> • A map of every Underground station; tap one for its trains.
>
> JOURNEYS
> • Plan the fastest route from where you are to any station, stop or postcode, with each step drawn on the map.
>
> EVERY DAY
> • Save your stops to the top of the screen.
> • Tap a time to get a notification 2 minutes before your bus or train arrives.
>
> No account, no adverts, no tracking.
>
> Live data: Powered by TfL Open Data. Maps © OpenStreetMap contributors. Next stop London isn't made by or connected with Transport for London.

**Keywords** (100 characters max):
> bus,tube,underground,train,london,arrivals,live,times,stop,overground,dlr,journey,planner,map,route

**Categories:** Navigation (primary), Travel (secondary)
**Age rating:** answer "None" to every question → 4+
**Privacy Policy URL:** https://ivankakaliciakova.github.io/next-stop-london/privacy.html
**Support URL:** https://ivankakaliciakova.github.io/next-stop-london/support.html
**Copyright:** 2026 and your name

### App Privacy answers

The app has no accounts or analytics. It does send your position to TfL when you ask for nearby stops or a journey from where you are, so the safest answer is:

- **Data types:** Location → **Precise Location**
- **Used for:** App Functionality
- **Linked to the user's identity:** No
- **Used for tracking:** No

### Screenshots

Apple needs at least 3 screenshots for the 6.9-inch iPhone size (1320 × 2868). Take them on an iPhone 16 Pro Max or 17 Pro Max, or in Xcode's Simulator (**File → Save Screen**). Good ones: a bus stop board, the line diagram, the Tube map, the nearest stop, and a journey.

### Notes for the reviewer

> No sign-in is needed. All times come from Transport for London's open data service (Powered by TfL Open Data). Location is optional.
> To try alerts: Buses → route 25, stop code 51391 → Show arrivals → tap any time over 3 minutes away.

## Things to know before you submit

- **Don't use TfL's name or logos** in the app name, icon or screenshots. The roundel and the Tube map design are TfL's trademarks. Stating "Powered by TfL Open Data", as the app does, is required.
- **TfL key:** TfL's open data terms ask public apps to register for a free key (api-portal.tfl.gov.uk). The app works without one, but with many users you'll want to register.
- **Map tiles:** the map pictures come from OpenStreetMap's free servers, which are meant for light use. If the app gets popular, move to a map tile service with a free plan (for example MapTiler or Stadia Maps).
- **Review:** Apple checks that an app does more than a website. The saved stops, arrival notifications and location features are there for that.
