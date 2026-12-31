# Tony’s Track Car Club

Tony’s Track Car Club (TTCC) helps drivers get to Mid-Atlantic high-performance driver education (HPDE) events and make the most of their time on track. As a club member, you can request an Event Support Pass for the track days you choose. Depending on your pass, you can reserve vehicle transport, park under the TTCC paddock tent, or get hands-on help with tire pressures and refueling between sessions. Full Support also offers scheduled pit-lane tire service during sessions where the organizer permits it.

[Join the club](dist/membership.html) to request support for your next track day.

## How membership works

The **$50 one-time fee** gives you lifetime access to club gatherings, the TTCC Monthly Newsletter, and the option to purchase Event Support Passes. Come to a cars-and-coffee meet or a group event as soon as you join. When you have a track date in mind, choose the support you want for that particular trip.

## Choose your Event Support Pass

| If you want to… | Choose | Starting rate |
| --- | --- | --- |
| Bring your own car and get help between sessions | [Livery Pass](dist/livery-pass.html) for light exterior detailing, tire-pressure, fluid and lug-nut checks, and refueling with supplied fuel where permitted. | $325 per staffed track day |
| Have a shaded spot for your car and a chair between runs | [Paddock Pass](dist/paddock-pass.html) for tent access, water, Gatorade and the option to request transport. | $720 per staffed track day |
| Spend your session breaks reviewing laps while someone looks after the car | [Trackside Pass](dist/trackside-pass.html) adds tire-pressure, fluid and lug-nut checks, light detailing and refueling to Paddock support. | $875 per staffed track day |
| Get support during designated sessions as well as in the paddock | [Full Support Pass](dist/full-support-pass.html) adds organizer-permitted pit-lane tire service and amateur photos and video to Trackside support. | $1,100 per staffed track day |
| Get support at the drag strip | [Drag Strip Support Pass](dist/drag-strip-pass.html) offers Test & Tune for up to four staffed hours or Race Day for up to eight. Confirm overtime when booking. | $325 for Test & Tune or $720 for Race Day |

Road-course passes are priced by **staffed day**. One day of Paddock support at Dominion starts at $720. Three staffed days at Watkins Glen start at $2,160 at the same level. Both figures cover the pass itself. Request and confirm trailer service separately.

## Plan a track day

1. Choose your event and enter the dates, venue and host organization in the [TTCC Club Calendar](dist/calendar.html). Register for driving sessions directly with the organizer.
2. Select your pass and the days you need support. If you want transport, request the trailer when you plan the trip. TTCC has one trailer spot and confirms it first come, first served. A pass purchase alone does not reserve it.
3. With transport confirmed, TTCC coordinates pickup, track drop-off and the return trip. If you bring your own car, meet TTCC in the paddock. On-site support depends on staffing for that date.

## Who you’ll meet in the paddock

- **The first-time driver** meets club members at Katie’s Cars & Coffee before their first HPDE and has a familiar tent to look for at the circuit.
- **The driver ready for a longer trip** has run Summit Point and wants to try Watkins Glen or VIR. They can compare staffed days and confirm a trailer slot before committing to the trip.
- **The experienced driver** knows what towing home feels like after a full day on track. With round-trip transport confirmed, they can travel separately, arrive rested and leave the return tow to TTCC.

Our [road-course venues](dist/tracks-serviced.html) include Virginia International Raceway, Watkins Glen International, Summit Point Motorsports Park, Dominion Raceway and New Jersey Motorsports Park. Explore [club events](dist/events.html), read the [newsletter](dist/newsletter.html), or visit the [FAQ](dist/faq.html) for tow equipment, passenger release and Bad Day Clause details.

## Run the website locally

From the repository root, start a static preview on Windows with Python installed:

```powershell
py -m http.server 8000 --directory dist
```

Open [localhost:8000](http://localhost:8000/) to browse the guest homepage and pass pages. Press Ctrl+C to stop. The hosted worker handles authentication, member-only pages and calendar requests. A static preview serves the public files only.

## How the hosted site works

- **Pages and build.** Public pages, styles, scripts and photos live in `dist/`. Edit the server logic in `worker/`. Run `py build.py` from the root to regenerate `dist/server/index.js` after changing bundled assets or worker code.
- **Member access and checkout.** The hosted homepage checks the signed-in user against an active `club_members` record before linking the TTCC card to member passes. The hosted checkout links use `TTCC_CHECKOUT_LIVERY`, `TTCC_CHECKOUT_PADDOCK`, `TTCC_CHECKOUT_TRACKSIDE`, `TTCC_CHECKOUT_FULL_SUPPORT`, `TTCC_CHECKOUT_DRAG_TEST_TUNE` and `TTCC_CHECKOUT_DRAG_RACE_DAY`. Passes without a configured link offer phone ordering. Automatic activation after the $50 payment still needs an end-to-end integration.
- **Calendar and confirmations.** The hosted calendar uses the worker’s database binding and the migrations in `drizzle/` to store reservations and reject conflicting dates. Configure `RESEND_API_KEY` and a verified `TTCC_EMAIL_FROM` to enable organizer email confirmations. The fallback is a prefilled email the member sends after saving the reservation.
- **Event lookup.** The optional [MotorsportReg API](https://api.motorsportreg.com/) lookup searches the selected month within 300 miles of ZIP code 20747. It requires approved server-side credentials in `MSR_AUTHORIZATION` and `MSR_ORGANIZATION_ID`. Members can enter event details manually. Importing an event fills in calendar details and leaves organizer registration to the driver.
- **Supabase rollout.** The club has provisioned a Supabase PostgreSQL project for member profiles and lifetime membership records. Connecting website sign-in and verified payment status to that project is a launch milestone. The existing worker and its database migrations are the implementation documented above.
