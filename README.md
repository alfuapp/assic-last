<<<<<<< HEAD
# ASSIC website
Next.js App Router website based on the supplied As-Salam Islamic Center SwiftUI project and screenshots.

## Development
`npm install` then `npm run dev`.

## Production
`npm run build` exports the site to `out/`. Host that directory on any static web host.

## Content
- Original logo from the iOS project.
- All 365 prayer timetable rows are copied from PrayerTimes.swift for 2026, using Europe/Helsinki wall time and original iqamah offsets.
- Friday schedules, events and audio links can be added, edited and removed in Admin. These records persist in browser localStorage only; they are not shared between visitors/devices. This is a local editor, not an authenticated CMS.
- No speaker names, recordings or upcoming events were seeded because the supplied app contains no such records. Audio uses HTTPS URLs provided by the editor.
- Timetables for years other than 2026 require a new dataset.
=======
# assic-last
Assic last project
>>>>>>> 4d8e49240f9a4b2db19b41c14f9f23065a039c92
