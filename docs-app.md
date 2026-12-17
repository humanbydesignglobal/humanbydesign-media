# The Human by Design app (Align-style), started 27 Nov 2026

Cici asked for "an app like Align" and chose to build a real app once, as a strong foundation. Publishing costs Apple $99/yr (AED 379) + Google Play $25 once. She enrolled with Apple as an individual (her legal name shows as seller until she has a registered business). Cici asked Claude to do all the steps itself ("all steps are yours"); she only does what needs her ID, card, codes, passwords or secret keys.

## Status (28 Nov 2026, evening Dubai)
- Code in GitHub: repo humanbydesignglobal/humanbydesign-media, branch `app` (separate from the live site branch website-arabic).
- Web version LIVE at humanbydesign.global/app. Purchases don't work on web.
- Website and app match: report "Your Design, Decoded" now AED 55. See content/engine.md.
- Terms and Privacy live at /terms and /privacy (EN + Lebanese AR). Cici hasn't confirmed the refund wording yet.
- Ask function at /.netlify/functions/ask is LIVE (28 Nov 2026): Cici's Anthropic key is in Netlify (project lustrous-jelly-eea175) as ANTHROPIC_API_KEY, all scopes, not marked secret (secrets need a paid Netlify plan). Tested: answers correctly. Body: {lang, name, chart, messages}.
- Expo: account cici@humanbydesign.global (Business), organization `human-by-design`, project `human-by-design`, projectId 33494578-2dd4-409b-924c-e2f84ee904bf. GitHub connected.
- Android: upload keystore created by Claude (alias humanbydesign, PKCS12), uploaded by Cici to Expo. First Android build succeeded 27 Nov 2026 (preview APK). Cici has no Android phone; App Store first.
- iPhone only at launch (ios.supportsTablet false).

## Apple (approved 28 Nov 2026)
- Team ID LH3H549DY4 (individual, Cynthia Khoury, cynthia.khourym@gmail.com). Renewal 28 Nov 2027.
- Bundle ID global.humanbydesign.app. App Store Connect app "Human by Design", Apple ID 6840302701, SKU HBD-IOS-001, primary language English (U.S.).
- App Store Connect API key "Expo" (Admin), Key ID 9Y52CVJQNA, Issuer 829a8907-c364-422a-95f1-ba0763e65158; .p8 uploaded by Cici to Expo.
- Apple Distribution certificate 2X5G7FG3QT (expires 28 Nov 2027), sent to Cici as HumanByDesign-Distribution.p12 + password file (she must keep both). App Store provisioning profile "Human by Design App Store" (RHXGXN65YV). Both in Expo project credentials.
- eas.json submit.production.ios: ascAppId 6840302701, appleTeamId LH3H549DY4.
- Paid Apps agreement Active (28 Nov 2026 – 27 Nov 2027); bank account (Wio, AED) and W-8BEN Active.
- Still Cici's: apply to the Small Business Program (15%), then turn on the matching toggle in RevenueCat. Decide EU trader status (EU excluded until then). Unused In-App Purchase keys FM2M989787 and CG23PM4U49 can be deleted.
- Listing done in EN + AR (AR subtitle "تصميمك، مشروح بكلام بسيط"), privacy labels, age rating 4+, pricing and availability.
- Screenshots: 6 EN + 6 AR in the "iPhone with Dynamic Island (medium display)" slot at 1206×2622 (originals 1290×2796 in store/screens/ on branch `app`, resized while uploading).

### In-app products (each with EN + AR display names)
- Subscription group "Human by Design Membership" (22634518), group display name set in English. Gold Yearly hbd_gold_yearly $149.99 (6840305272), Gold Monthly hbd_gold_monthly $14.99 (6840305413), Silver Yearly hbd_silver_yearly $99.99 (6840305375), Silver Monthly hbd_silver_monthly $9.99 (6840305470). 174 of 175 regions (China mainland excluded).
- My Chart hbd_my_chart, non-consumable, $14.99 (6840305508). My People hbd_my_people, consumable, $0.99 (6840305563). Both in all offered regions.
- Review screenshot (store/review-paywall.jpg) on all 6 products.
- **Free first week (Cici, 28 Nov):** introductory offer "Free for the first week" on all 4 subscriptions, from 28 Nov 2026, no end date, 175 regions. Apple bills automatically after 7 days unless the person cancels; one free week per person per group. The paywall shows "Start your free week" and "Free for 7 days, then <price>…" (EN + AR) only when RevenueCat says the person is eligible (`hasFreeTrial` in src/billing/store.ts).
- RevenueCat: iOS key in app.json extra.revenuecat.ios; entitlements `silver` (all 4 subs) and `gold` (gold subs).

### Builds and submission
- Build 4 = deep reading + daily practice + RevenueCat key. Build 5 = free-week paywall (started 28 Nov).
- **Submitted for App Review 28 Nov 2026, ~16:50 Dubai:** version 1.0 with build 5, plus the subscription group, all 4 subscriptions and both one-time purchases (8 items). Status "Waiting for Review"; Apple says up to 48 hours, result comes by email.
- **28 Nov, 20:39: Apple replied "Guideline 2.1 - Information Needed"** (not a bug). They asked for a screen recording on a physical device plus notes on purpose, setup, external services, regions and regulation. Claude wrote the notes (App Review Information > Notes, copy in store/review-notes.txt on branch `app`). Cici recorded two clips on her iPhone (TestFlight build 5); Claude joined and compressed them into human-by-design-review.mp4 (attached). Reply sent to App Review, version updated, **resubmitted 28 Nov ~22:05 Dubai: Waiting for Review** (all 8 items).
- **APPROVED 30 Nov 2026** (all 8 items). Cici said release: **released 30 Nov ~19:35 Dubai**, status Ready for Distribution, 147 countries. App Store link: https://apps.apple.com/app/id6840302701
- The TestFlight sandbox purchase took over a minute to confirm (the paywall button spun). RevenueCat recorded the Gold trial fine. Possible next update: a "Confirming with Apple…" message while a purchase is pending.
- Release is set to "Manually release this version": after approval, the app goes live only when Cici says go (so the launch pack can go out at the same moment).
- Gotchas learned: App Store Connect's "Add for Review" menus only work with real clicks (not script clicks); the Privacy Policy URL is needed for EACH localization (Arabic too); the subscription group needs a display name before it can be submitted.
- **1.0.3 submitted for App Review 17 Dec 2026 ~12:53 Dubai** (build 22): Cici's new wax seals (5 type seals + fingerprint seal) as seals, icon, splash and favicon; fingerprint seal on sign-in; Today shows one plans card. What's New written in EN + AR. Release: manual (Cici says go after approval).
- Build from GitHub: expo.dev → Builds → Build from GitHub → platform iOS, git ref `app`, profile `production`, environment Production, tick auto-submit with submit profile `production`.

## Tap to explain (Cici, 30 Nov 2026: "everything on the body graph let it be clickable and explainable. even the personality and design columns")
- src/components/ExplainSheet.tsx: tap a centre (does / defined or open here / trap, wisdom, question), a channel (defined, hanging gate or not, life/gift/watch, both gates), a gate (centre, active planets and lines, gift/shadow), a planet row (planet, gate, gift/shadow, line) or the Design / Personality header (what red and black mean). Free for everyone. Bodygraph.tsx has invisible tap areas; hint line under the chart. Version 1.0.1 (iOS build started 30 Nov, auto-sent to TestFlight; not submitted to App Review). Web app updated.
- Launch posts ON HOLD until Cici says the app is great (see content/app-launch.md).

## Deeper content (28 Nov 2026, after Cici's TestFlight feedback: "not enough", "notes too vague and short")
- Full reading in chapters (src/components/FullReading.tsx): type, authority, profile (both lines), definition, centres, channels (src/content/channels-deep.ts), gates per planet (src/content/gates-deep.ts), lines (src/content/deep.ts). Channel and gate pages in Learn use the same content.
- Today: one practice per day from 10 per type (src/content/daily.ts) with "Try this" and "A question to sit with", an authority check-in, and the sky (Sun and Earth gates and what they mean for you).

## Voice (ElevenLabs)
- **28 Nov: voice is OFF everywhere.** After TestFlight, Cici said the clone doesn't sound like her ("more indian even in english"). Audio comes back only when voices named exactly "Cici English" and "Cici Lebanese" exist in her ElevenLabs account (made from clean recordings), or she records the lessons herself. Then swap in a fresh ElevenLabs key (the old one was pasted in chat).
- Pipeline: GitHub Action on branch `app` (.github/workflows/voice.yml, scripts/voice-generate.mjs) with the repo secret ELEVENLABS_API_KEY publishes MP3s to humanbydesign.global/voice/ (manifest.json). In Arabic audio, HD terms are written in English (scripts/voice-scripts.ts) so she says them in her English accent.

## Changes asked by Cici after seeing Align up close (27 Nov 2026)
- Design (red, left) and Personality (black, right) columns beside the bodygraph: 13 planets each, glyph + gate.line.
- My People is for looking up anyone's design, not only compatibility. Person page opens on "<Name>'s design"; compatibility is an optional "You two" tab. Relation is optional. List shows type · authority · profile.
- Chart tabs: "Your design" | "Life theme" (incarnation cross) | "How you work best". Arabic: تصميمك | موضوع حياتك | كيف بترتاح.
- Wording rule (Cici: don't steal unless it's the only wording): use standard Human Design terms from Ra Uru Hu's system; never copy Align's own phrasing.
- Engine: true lunar node, precise osculating node, in both the app and site/hd-engine.js. Checked against Cici's own Align chart: all match.
- Type wax seals via components/TypeSeal.tsx.

## "The go-to app for Human Design" (Cici, 27 Nov 2026)
Roadmap: 1) Learn tab (DONE), 2) daily companion (morning reminder + experiment journal), 3) shareable design card (Story size, with seal). Later: Android, readers bookable in the app, accounts/sync.
- Tabs: Today | My chart | Ask | My people | Learn. Settings via a gear on Today.
- Generator daily tip "go to bed tired" replaced (Cici's rule).
- Strategy/runway shared 27 Nov: launch around mid-December, first Apple payout early February; year-1 estimate ~$9k slow / ~$36k solid / ~$100k strong. Cici kept the readings and readers ("keep them for now").

## Pricing: exactly like Align (Cici's decision, 27 Nov 2026)
- Silver: $9.99/month or $99.99/year. Gold: $14.99/month or $149.99/year (Silver + unlimited Ask). My Chart: $14.99 one-time. My People: $0.99 per extra person. All subscriptions start with a free week.
- Free: your chart, 5 days of daily tips, 1 person, 1 Ask question. Life theme, How you work best and Learn are free for now.

## Stack
- Expo SDK 58 + Expo Router + TypeScript. Store builds via EAS. Web build uses experiments.baseUrl "/app".
- In-app purchases: RevenueCat (react-native-purchases).
- Ask (AI): app calls extra.askUrl. Gated in the app only for now; add a server-side Gold check before launch.
- Chart engine `src/engine/hd.ts` mirrors `site/hd-engine.js` (`npm test` compares them).
- Data stays on the phone (AsyncStorage). Audio: expo-audio.

## To update the web version
Build from branch `app` with `npx expo export --platform web`, copy dist/ to site/app/ on website-arabic, push.
