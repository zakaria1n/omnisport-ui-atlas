# OmniSport screen map

This is the hand-off map for implementing the UI page by page. A listed screen may reuse the layout of another route, but has a separate purpose and feature checklist. The **UI Atlas** at `index.html` has a visual card for each entry and opens the linked reference image.

## Product rules represented by the screens

- OmniSport manages sports-facility reservations; it is not a league or player-management app.
- Clients book for themselves. Coaches book future sessions for teams assigned by a complex administrator.
- A coach may request up to four future sessions, at most one per week. Confirm the series only if every selected date remains available.
- Employees may record phone/walk-in bookings with a guest name and phone, without creating an account. They can link a booking later if the customer asks and confirms their details.
- Cancellation and rescheduling retain the two-hour cutoff. Arrival/check-in follows the configured time window.
- Facility and complex details must reflect configured data. Estimated values are not collected revenue. Payments are simulated.
- Email verification and email-based password recovery are out of scope.

## Public and booking journey

| Screen | Route | Main contents and actions | Visual reference |
| --- | --- | --- | --- |
| Public entry | `/index.html` | Choose Client/Coach or Administration/Staff; consistent logo, locale and theme controls. | Home concept |
| Home | `/play.html` | Cinematic sports hero, search by city/sport, complex highlights, sport discovery and scroll story. | 01 Home |
| Complex discovery | `/complexes.html` | Search/filter real complexes and show published sport/facility summaries. | 02 Discovery |
| Complex details | `/complex.html` | Location and configured information, published facilities, sports and booking links. | 02 Discovery |
| Facility details | `/facility.html` | Published photos, sport/surface, hours, prices and availability entry. | 03 Booking |
| Availability and booking | `/availability.html` | Date, duration and available time selection, price, confirmation, conflict recovery. | 03 Booking |
| Reservation receipt | `/bookings.html?confirmation=latest` | Confirmed status, reservation reference and details, simulation-only payment note, next actions. | Generated concept |
| Sign in | `/account.html?mode=login` | Email/password and links to registration; route by account role after sign-in. No email recovery. | 09 Sign in |
| Create account | `/account.html?mode=register` | Name, phone, email and password; confirmation and link back to sign in. No email verification. | Generated concept |

## Client space

| Screen | Route | Main contents and actions | Visual reference |
| --- | --- | --- | --- |
| Client home | `/account.html` | Greeting, next booking, reserve shortcut, upcoming list, mini calendar and activity summary. | Generated concept |
| My bookings | `/bookings.html` | Upcoming/past filters, booking details and status, reschedule/cancel under H−2. | 07 Client bookings |
| My account | `/account.html#profile` | Name, phone, read-only email, password change, language/theme preference and sign out. | Generated concept |
| Client notifications | `/notifications.html?scope=client` | Private booking updates, read state and link to the affected booking. | Client bookings visual language |

## Coach space

| Screen | Route | Main contents and actions | Visual reference |
| --- | --- | --- | --- |
| Coach overview | `/coach.html` | Assigned teams, next sessions, upcoming count and clear plan-session entry. | 04 Coach |
| My teams | `/coach.html#teams` | Assigned team list and the coach-editable team identity fields. | 12 Coach teams |
| Team detail | `/coach.html#team-detail` | Team identity and upcoming/past sessions limited to this team. | 12 Coach teams |
| Plan sessions | `/availability.html?team=1` | Select team and facility, choose up to four dates, one per week; confirm all or recover conflicts. | 08 Session planner |
| Session history | `/coach.html#history` | Team/date filters and reservation status/detail; no player attendance or match results. | 04 Coach |

## Employee/reception space

| Screen | Route | Main contents and actions | Visual reference |
| --- | --- | --- | --- |
| Reception overview | `/workspace.html?role=employee` | Assigned complex, today’s schedule, reservation counts and quick booking entry. | 05 Reception |
| Daily schedule and check-in | `/workspace.html#reception-dashboard` | Ordered reservations, eligible acceptance/check-in actions and urgent closure entry. | 05 Reception |
| Phone/walk-in booking | `/availability.html?staff=1` | Select facility/time, record guest name/phone and optional note, confirm booking. No account required. | Generated concept |
| Booking history | `/staff-bookings.html` | Date/status/facility filters, guest/name/phone/reference search and guarded booking actions. | 10 Staff booking |
| Link guest booking | `/staff-bookings.html#link-guest` | Match a guest reservation to a client after exact name/phone confirmation. | 10 Staff booking |
| Staff inbox | `/notifications.html?scope=staff` | Complex-scoped activity, unread state and reservation links. | Staff booking visual language |

## Complex administrator space

| Screen | Route | Main contents and actions | Visual reference |
| --- | --- | --- | --- |
| Complex overview | `/workspace.html?role=admin` | Today’s operations, real reservation totals, facility occupancy, schedule and activity. | 13 Admin control room |
| Facilities | `/workspace.html#workspace-facilities` | Actual facility inventory, sport grouping, publication state, photos and settings. | 11 Admin facilities |
| Opening hours and pricing | `/facility.html?tab=hours-pricing` | Weekly facility hours, duration tariffs, validation and save feedback. | 11 Admin facilities |
| Closures and maintenance | `/closures.html` | Closure range, affected booking decisions, reschedule/cancel resolution and urgent closure. | 11 Admin facilities |
| Coaches and teams | `/workspace.html#workspace-teams` | Create teams, assign sport and coach, edit team identity; coach assignment stays admin-owned. | Generated concept |
| Staff access | `/workspace.html#workspace-staff` | Create or assign an account to the complex as Employee or Complex manager; edit/remove assignment. | Generated concept |
| Reservation operations | `/staff-bookings.html?admin=1` | Search/filter complex reservations and apply permitted booking actions. | 06 Admin revised |
| Operations and reports | `/operations.html` | Date and facility filters, booking statuses, occupied minutes and clearly labelled estimates. | 06 Admin revised |
| Complex inbox | `/notifications.html?scope=admin` | Booking activity and operational messages with direct task links. | 06 Admin revised |

## Platform administrator

| Screen | Route | Main contents and actions | Visual reference |
| --- | --- | --- | --- |
| Platform complex management | `/platform.html` | Registered complex list, status/search, add complex and assign an administrator. | Generated concept |
| Platform access roles | `/platform.html#roles` | Assign a supported complex role to an existing account and review access per complex. | Generated concept |

## Shared requirements for implementation

- Use the same OmniSport mark, typography hierarchy, evergreen/navy surfaces and lime action color across roles.
- Use one global header/navigation pattern per role; active page, mobile menu and return paths must be clear.
- Every list/form needs loading, empty, error and success states. Destructive actions need a confirmation with the affected reservation/facility named.
- Use real API data, accessible labels, keyboard focus and responsive layouts. Respect `prefers-reduced-motion`.
- Treat generated image text as nonfunctional placeholder copy. Rebuild each screen with semantic HTML and real product data.
- Do not add features that are absent from these requirements (player roster, invite, league, tournament, real payment, e-mail recovery, invented venue map).
