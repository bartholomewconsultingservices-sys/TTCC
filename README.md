# Tony’s Track Car Club

Tony’s Track Car Club (TTCC) serves Mid-Atlantic drivers attending high-performance driver education (HPDE) events. Joining the club and buying track-day support are two separate purchases.

## Who TTCC serves

1. **The first-time driver.** They’ve never been to a track day and don’t know anyone in the paddock. The $50 membership gives them a way to meet drivers at a group event and ask what to expect. When they’re ready for their first event, they already have familiar faces to look for.
2. **The intermediate driver planning a bigger trip.** They’ve run local events at Summit Point and want to take their own car to Watkins Glen International (WGI) or Virginia International Raceway (VIR). An event pass lets them choose how much paddock support they want for that event. They can also request the trailer spot before planning the drive.
3. **The veteran who wants to arrive fresh.** They know how to load a trailer and manage a track event. They also know what it feels like to tow home after the last session. With an event pass and a confirmed round-trip transport reservation, TTCC handles the car while they travel separately, arrive ready to drive, and enjoy an easier trip home.

## Join the club for $50

Tier 1 is club membership. The one-time $50 lifetime membership fee gives a member access to the TTCC Monthly Newsletter, club group events, and the option to purchase track-day support passes. A member can participate in the club without buying a pass. Trackside services and car transport require a separate event pass.

## Choose a pass for a specific event

After joining, a member chooses an event and buys the level of support they want for that event. They can choose a different pass the next time they attend. Pricing for the event passes is still to be set.

| Level | Purchase | Included support |
| --- | --- | --- |
| Tier 1 · Club Member | $50 once for lifetime membership | Monthly newsletter, group events, and eligibility to purchase event passes. |
| Livery Pass · On-site car care | Starting at $325 per track event | The member brings their own car. Between sessions, TTCC provides light exterior cleanup and checks tire pressures, fluid levels, and lug nuts. TTCC also refuels the car with member-supplied fuel where venue rules allow. TTCC-supplied fuel costs an additional $5.25 per gallon. No trailer slot is required or included. |
| Tier 2 · Paddock | Separately priced event pass | Reservable shaded parking, tent seating, water, and Gatorade. Members can request door-to-track transport. |
| Tier 3 · Trackside | Separately priced event pass | Paddock benefits plus between-session tire-pressure, fluid, and lug-nut checks, light detailing, and vehicle refueling with member-supplied fuel. |
| Tier 4 · Full Support | Separately priced event pass | Trackside benefits plus scheduled pit-lane tire service where permitted and amateur photos and video during designated sessions. |

For example, a driver could pay $50 to join, attend a club gathering, then buy a Trackside pass for Summit Point. For a later VIR event, that same member could choose a Paddock pass and bring their own car.

## Reservations and implementation

Trailer bookings are first come, first served, with one member car per slot and no overlapping transport reservations. Livery bookings use on-site service time only and are subject to staff availability. Purchasing a pass and confirming trailer space are separate steps. A confirmed transport reservation covers pickup, track drop-off, and the return trip.

The current website shows membership benefits, pass descriptions, a calendar preview, and FAQs. Enrollment, payments, pass purchases, and trailer booking are planned features. When implementing checkout, require membership before selling an event pass and associate each pass with its event. Display the joining fee and event-pass price separately.

Pass prices, membership renewal terms, and how event-organizer registration is handled remain open decisions.

## Calendar data sources

The [MotorsportReg Developer API](https://api.motorsportreg.com/) is a prospective source for event dates, venues, and host organizations. Members currently enter event details in the TTCC Club Calendar. TTCC’s shared reservation database controls availability and blocks booked dates.

## Reservation confirmations

A newly confirmed date triggers an organizer notification to antoinebarholomew@gmail.com. Set RESEND_API_KEY and TTCC_EMAIL_FROM (a verified sender) as hosted runtime variables to enable automatic email. When automatic sending is unavailable, the member sees a prefilled email link and must send the message. Either way the booking remains saved. A conflicting date never triggers another confirmation.
