# Jamsheed Hussain Junaidy — Wedding Invitation

A responsive Next.js wedding invitation built around the uploaded invitation PDF and supplied media. It includes a three-tap jasmine entrance, opening video, looping hero video, Nasheed audio control, interactive flower-and-petal bursts, a gentle limited jasmine/petal rain, a live analogue clock, a real-time Nikah countdown, an interactive December 2026 calendar, venue cards, Google Maps search links, Google Calendar actions and individual Dua cards.

## Run locally

Requirements: Node.js 20.9+.

```powershell
npm install
npm run dev
```

Keep the PowerShell window running while testing. Open http://localhost:3000 in your browser. If the browser says `ERR_CONNECTION_REFUSED`, check that `npm run dev` is still running and that the terminal shows `Ready` with the local URL.

## Production build

```powershell
npm run build
npm start
```

## PDF-sourced wedding details

- Groom: Jamsheed Hussain Junaidy
- Groom's parents: Mr. & Mrs. Jaweed Hussain Junaidy
- Bride identity: intentionally displayed only as “The Daughter of”
- Bride's parents: Mr. & Mrs. Mohammad Mahmood Riyaz
- Nikah: Thursday, 17 December 2026, after Isha Prayer at 8:00 PM
- Valima: Saturday, 19 December 2026, reception and dinner from 8:30 PM onwards
- Venue for both events: Rose Max Function Hall, Pillar No. 102, Attapur, Hyderabad
- Best compliments: Dr. Yahiya Hussain Junaidy, Dr. Khizer Hussain Junaidy et al.
- Grandfathers remembered: Late Hazrat Khursheed Junaidy Saahab and Late Hazrat Altaf Hussain Junaidy Saahab

Names and event details visible in the visual reference screenshots are not used as invitation content. The PDF is the content source.

## Supplied assets

- `public/assets/entrance.mp4` — opening sequence
- `public/assets/hero-loop.mp4` — looping hero background
- `public/assets/wedding-nasheed.mp3` — audio
- `public/assets/jasmine.svg` and `petal.svg` — burst particles
- `public/assets/door-arch.webp` and `jasmine-arch.webp` — visual reference imagery used as backgrounds

## Interaction notes

- Tap the three jasmine blooms on the opening screen to start the invitation.
- The supplied entrance video plays and the Nasheed starts from the same user interaction. When the video ends, the main invitation is revealed.
- Tap anywhere in the hero section or use “Scatter the jasmine” to burst both flowers and petals at the tap position. A small number of slow-falling flowers and petals follow for a limited time.
- The analogue clock shows the device's current local time. The countdown targets 17 December 2026 at 8:00 PM India Standard Time.
- Select 17 or 19 December in the calendar to view the event details and add the selected event to Google Calendar.

## Final checks before publishing

The Google Maps links open a venue search rather than a verified venue pin. Replace them with the venue's confirmed share link if available. Browser autoplay policies may require the visitor's first tap; the invitation uses the three-tap entrance gesture to initiate audio playback.
