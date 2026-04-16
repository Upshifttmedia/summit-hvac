# Summit Heating & Cooling — Demo Site

Marketing website for Summit Heating & Cooling, a fictional HVAC company in Santa Cruz County, CA. Built to demo AI voice automation services to real HVAC business owners.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Replacing the Maya Demo Audio

The audio player in the VoiceDemo section uses `/public/maya-demo.mp3`.

To replace the placeholder:

1. Record or generate a sample call with your AI receptionist (Maya)
2. Export as `.mp3`, recommended bitrate: 128kbps, stereo
3. Replace `/public/maya-demo.mp3` with your recording
4. The audio player will automatically use it — no code changes needed

**Suggested call script for the demo recording:**
- Caller: "Hi, I need someone to look at my AC, it's not cooling right."
- Maya: "Of course! I'd be happy to get that scheduled for you. Can I get your name and the address where the unit is located?"
- [booking flow continues...]

## Standalone Demo Page

Visit `/demo` for a standalone version of the AI receptionist demo — no navbar, no footer. Use this URL in cold email outreach and DMs so prospects can go directly to the demo.

## Deploy to Vercel

```bash
npm run build   # confirm zero errors first
vercel deploy
```

## Tech Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide React

## Phone Number

All CTAs use `(831) 425-9125` / `tel:8314259125` — connect this to your Twilio number linked to Maya.
