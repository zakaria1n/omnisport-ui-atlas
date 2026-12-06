const ref = (n, file) => `assets/reference/${String(n).padStart(2, "0")}-${file}.png`;
const gen = (file) => `assets/generated/${file}.png`;

const screens = [
  {id:"home",role:"Public",title:"OmniSport home",route:"/play.html",image:ref(1,"home-concept"),kind:"Design reference",source:"assets/design-reference/01-home-concept.png",summary:"Cinematic entry into sports discovery, with a direct search and a scroll-led introduction.",features:["Full-bleed sports-complex hero with clear Explore action","Quick city and sport search","Complex highlights and sports discovery sections","Scroll reveals respect reduced-motion settings"]},
  {id:"entry",role:"Public",title:"Choose a space",route:"/index.html",image:ref(1,"home-concept"),kind:"Shared visual language",source:"assets/design-reference/01-home-concept.png",summary:"The public role gateway leads people to client booking or staff access.",features:["Client or coach entry","Administration and employee entry","One brand mark and shared global header"]},
  {id:"discovery",role:"Public",title:"Complex discovery",route:"/complexes.html",image:ref(2,"discovery-concept"),kind:"Design reference",source:"assets/design-reference/02-discovery-concept.png",summary:"Browse the real published complexes and filter by city and available sports.",features:["Search by city and sport","Photo-led complex cards from real API data","Active sports and facility counts","No invented venue inventory"]},
  {id:"complex-detail",role:"Public",title:"Complex details",route:"/complex.html",image:ref(2,"discovery-concept"),kind:"Shared visual language",source:"assets/design-reference/02-discovery-concept.png",summary:"A focused view of one complex and its published facilities.",features:["Complex identity, location and published information","Facilities grouped by sport","Choose a facility to view its schedule","Only configured complex data is shown"]},
  {id:"facility",role:"Public",title:"Facility details",route:"/facility.html",image:ref(3,"booking-concept"),kind:"Design reference",source:"assets/design-reference/03-booking-concept.png",summary:"Facility profile, published photos, rules, pricing and a route to availability.",features:["Facility photos and sport/surface details","Published hours and prices","Clear Reserve action","Responsive image and details layout"]},
  {id:"availability",role:"Public",title:"Availability and booking",route:"/availability.html",image:ref(3,"booking-concept"),kind:"Design reference",source:"assets/design-reference/03-booking-concept.png",summary:"Choose date, duration and a server-confirmed available start time.",features:["Date and duration selection","Only server-provided available time slots","Current price before confirmation","Conflict recovery and next-available-day action"]},
  {id:"booking-confirmation",role:"Client",title:"Reservation confirmation",route:"/bookings.html?confirmation=latest",image:gen("booking-confirmation"),kind:"Generated concept",summary:"A clear confirmation and receipt after the reservation request succeeds.",features:["Reservation reference, facility, date and time","Simulation-only payment label","View bookings and add-to-calendar actions","Preparation details without invented venue claims"]},
  {id:"sign-in",role:"Client / Coach",title:"Sign in",route:"/account.html?mode=login",image:ref(9,"sign-in"),kind:"Design reference",source:"assets/design-reference/09-sign-in.png",summary:"A shared sign-in entry for client and coach accounts.",features:["Email and password form","Create-account route","Coach and client permissions direct to the right workspace","No email verification or email password recovery"]},
  {id:"signup",role:"Client",title:"Create account",route:"/account.html?mode=register",image:gen("signup"),kind:"Generated concept",summary:"A full-page account-creation reference that pairs with sign-in.",features:["Name, phone, email and password fields","Password confirmation and concise consent","Link back to sign in","No email verification step"]},
  {id:"client-home",role:"Client",title:"Client home",route:"/account.html",image:gen("client-home"),kind:"Generated concept",summary:"A useful account landing page centered on the next booking and a clear path to reserve.",features:["Next reservation card with guarded actions","Upcoming and past booking switch","Calendar and activity summary","Reserve a court shortcut"]},
  {id:"client-bookings",role:"Client",title:"My bookings",route:"/bookings.html",image:ref(7,"client-bookings"),kind:"Design reference",source:"assets/design-reference/07-client-bookings.png",summary:"Upcoming and completed reservations with the current cancellation and rescheduling rules.",features:["Upcoming and past reservations","Reservation status and details","Reschedule or cancel before H−2","Calendar and reservation activity"]},
  {id:"client-account",role:"Client",title:"My account and profile",route:"/account.html#profile",image:gen("client-account"),kind:"Generated concept",summary:"Profile details, password change and language or appearance preferences.",features:["Name and phone fields","Email identifier shown read-only","Change password form","Language, theme and sign-out actions"]},
  {id:"client-notifications",role:"Client",title:"Client notifications",route:"/notifications.html?scope=client",image:ref(7,"client-bookings"),kind:"Shared visual language",source:"assets/design-reference/07-client-bookings.png",summary:"Private status updates that take the client back to the related reservation.",features:["Reservation confirmation and status updates","Read/unread state","Open related booking","Empty and loading states"]},
  {id:"coach-home",role:"Coach",title:"Coach overview",route:"/coach.html",image:ref(4,"coach-concept"),kind:"Design reference",source:"assets/design-reference/04-coach-concept.png",summary:"Team-centered workspace for planning upcoming sessions and reviewing the season.",features:["Assigned teams and upcoming sessions","Next-session summary","Plan future sessions action","Team-specific activity and booking history"]},
  {id:"coach-teams",role:"Coach",title:"Teams and team identity",route:"/coach.html#teams",image:ref(12,"coach-teams"),kind:"Design reference",source:"assets/design-reference/12-coach-teams.png",summary:"Teams provisioned by the complex manager; coach can update identity details only.",features:["Assigned team list and sport","Team details and upcoming reservations","Edit team name, description and logo","No roster, player invitations or competition tools"]},
  {id:"coach-team-detail",role:"Coach",title:"Team detail and sessions",route:"/coach.html#team-detail",image:ref(12,"coach-teams"),kind:"Shared visual language",source:"assets/design-reference/12-coach-teams.png",summary:"A team-specific schedule and booking history within the coach's assignments.",features:["Team identity and assigned facility activity","Upcoming and past team sessions","Open a session or manage the series","Access limited to assigned teams"]},
  {id:"coach-planner",role:"Coach",title:"Plan future sessions",route:"/availability.html?team=1",image:ref(8,"coach-session-planner"),kind:"Design reference",source:"assets/design-reference/08-coach-session-planner.png",summary:"Reserve up to four future sessions for an assigned team, with at most one date per week.",features:["Select team, facility, weekday, time and duration","Choose one to four future dates","Review conflicts before all-or-nothing confirmation","Clear recovery when one date becomes unavailable"]},
  {id:"coach-history",role:"Coach",title:"Session history",route:"/coach.html#history",image:ref(4,"coach-concept"),kind:"Shared visual language",source:"assets/design-reference/04-coach-concept.png",summary:"A filterable history for the coach's team reservations.",features:["Filter by team and date range","Confirmed, completed and cancelled states","Open a session or its reservation details","No player attendance or match result tracking"]},
  {id:"employee-home",role:"Employee",title:"Reception overview",route:"/workspace.html?role=employee",image:ref(5,"reception-concept"),kind:"Design reference",source:"assets/design-reference/05-reception-concept.png",summary:"Daily desk view for the assigned complex, with schedule, arrivals and quick booking entry.",features:["Today’s schedule and reservation counts","Awaiting acceptance and arrival status","Quick phone or walk-in booking action","Complex-scoped staff view"]},
  {id:"employee-schedule",role:"Employee",title:"Daily schedule and check-in",route:"/workspace.html#reception-dashboard",image:ref(5,"reception-concept"),kind:"Shared visual language",source:"assets/design-reference/05-reception-concept.png",summary:"A readable front-desk schedule for accepting reservations and recording arrivals.",features:["Today’s ordered reservations","Accept pending requests under existing rules","Check in in the configured arrival window","Emergency closure path"]},
  {id:"employee-guest-booking",role:"Employee",title:"Phone or walk-in booking",route:"/availability.html?staff=1",image:gen("staff-guest-booking"),kind:"Generated concept",summary:"Staff booking flow captures a guest's name and phone without creating an account.",features:["Facility, date, duration and open-slot selection","Guest full name and phone","Optional booking note","Link the guest to an account later only on request"]},
  {id:"employee-bookings",role:"Employee",title:"Reception booking history",route:"/staff-bookings.html",image:ref(10,"staff-booking"),kind:"Design reference",source:"assets/design-reference/10-staff-booking.png",summary:"Search and operate on reservations scoped to the employee’s assigned complex.",features:["Filter by day, status and facility","Search guest name, phone or reservation reference","Accept, cancel, check-in or mark no-show under current rules","Payment clearly labelled as simulated"]},
  {id:"guest-link",role:"Employee",title:"Link guest booking to a client",route:"/staff-bookings.html#link-guest",image:ref(10,"staff-booking"),kind:"Shared visual language",source:"assets/design-reference/10-staff-booking.png",summary:"A guarded account-linking task after the guest asks to connect a booking.",features:["Find a guest reservation","Confirm exact name and phone","Select the matching client account","Booking then appears in the client's account"]},
  {id:"employee-inbox",role:"Employee",title:"Staff inbox",route:"/notifications.html?scope=staff",image:ref(10,"staff-booking"),kind:"Shared visual language",source:"assets/design-reference/10-staff-booking.png",summary:"Complex-scoped operational notices and booking activity.",features:["Reservation activity and staff notices","Unread state and status filter","Link to booking details","No broader user directory"]},
  {id:"admin-home",role:"Complex admin",title:"Complex overview",route:"/workspace.html?role=admin",image:ref(13,"admin-control-room-concept"),kind:"Approved admin reference",source:"assets/design-reference/13-admin-control-room-concept.png",summary:"A creative operations dashboard grounded in configured facility and booking data.",features:["Today’s reservation and status summary","Facility occupancy based on published hours and closures","Estimated booking value clearly labelled","Upcoming schedule and latest booking activity"]},
  {id:"admin-facilities",role:"Complex admin",title:"Facilities and inventory",route:"/workspace.html#workspace-facilities",image:ref(11,"admin-facilities"),kind:"Design reference",source:"assets/design-reference/11-admin-facilities.png",summary:"Manage actual configured facilities, grouped by sport and publication state.",features:["Create and edit the real facility records","Facility photos and publication state","Open schedule, settings and closures","No venue map or unsupported amenities"]},
  {id:"admin-hours-pricing",role:"Complex admin",title:"Opening hours and pricing",route:"/facility.html?tab=hours-pricing",image:ref(11,"admin-facilities"),kind:"Shared visual language",source:"assets/design-reference/11-admin-facilities.png",summary:"Per-facility weekly opening hours, duration prices and surcharges.",features:["Weekly opening and closing times","Tariff rules by sport and duration","Validation and clear save feedback","Availability uses these saved rules"]},
  {id:"admin-closures",role:"Complex admin",title:"Closures and maintenance",route:"/closures.html",image:ref(11,"admin-facilities"),kind:"Shared visual language",source:"assets/design-reference/11-admin-facilities.png",summary:"Schedule a closure and explicitly resolve affected reservations.",features:["Select facility and closure window","Review affected reservations","Choose a recoverable resolution per booking","Urgent closure records interruptions and notices"]},
  {id:"admin-teams",role:"Complex admin",title:"Coaches and teams",route:"/workspace.html#workspace-teams",image:gen("admin-teams"),kind:"Generated concept",summary:"Create complex-bound teams and assign existing or newly created coaches.",features:["Admin creates and assigns teams","Assign coach and sport","Coach edits team identity, not ownership","Manage account access with a separate staff section"]},
  {id:"admin-staff",role:"Complex admin",title:"Staff access",route:"/workspace.html#workspace-staff",image:gen("admin-teams"),kind:"Shared visual language",summary:"Create staff accounts or assign an existing account to the current complex.",features:["Assign employee or complex-manager role","Create an account or use an existing one","Edit or remove a complex-scoped role","Permissions remain enforced by the API"]},
  {id:"admin-bookings",role:"Complex admin",title:"Reservation operations",route:"/staff-bookings.html?admin=1",image:ref(6,"admin-revised"),kind:"Shared visual language",source:"assets/design-reference/06-admin-revised.png",summary:"Filter, inspect and manage the complex’s reservations using real data.",features:["Search and date/status filters","Reservation detail and action history","Staff acceptance and arrival controls","Simulated payment values stay labelled"]},
  {id:"admin-reports",role:"Complex admin",title:"Operations and reports",route:"/operations.html",image:ref(6,"admin-revised"),kind:"Design reference",source:"assets/design-reference/06-admin-revised.png",summary:"Operational counts and facility occupancy based on the stored schedule.",features:["Filter by date range and facility","Reservation counts by state","Occupied minutes over published operating time","Estimated amounts are not collected revenue"]},
  {id:"admin-inbox",role:"Complex admin",title:"Complex inbox",route:"/notifications.html?scope=admin",image:ref(6,"admin-revised"),kind:"Shared visual language",source:"assets/design-reference/06-admin-revised.png",summary:"Complex booking and operation notifications with direct links to relevant tasks.",features:["Complex-scoped booking updates","Read status and filtering","Open the related reservation","Staff activity and outbox state"]},
  {id:"platform-home",role:"Platform admin",title:"Platform complex management",route:"/platform.html",image:gen("platform-admin"),kind:"Generated concept",summary:"Manage registered complexes and account access from the separate platform role.",features:["Complex list with status, city and manager","Search and status filters","Create a complex and assign an existing administrator","Platform role separated from complex staff roles"]},
  {id:"platform-access",role:"Platform admin",title:"Platform access roles",route:"/platform.html#roles",image:gen("platform-admin"),kind:"Shared visual language",summary:"Assign complex roles to existing accounts and review access by complex.",features:["Choose the complex and account","Assign supported complex role","Review or remove platform-managed assignments","Every staff action remains complex-scoped"]},
];

const categories = ["All spaces", "Public", "Client", "Coach", "Employee", "Complex admin", "Platform admin"];
let active = "All spaces";
const filters = document.querySelector("#role-filters");
const grid = document.querySelector("#screens");
const search = document.querySelector("#search");
const dialog = document.querySelector("#screen-dialog");

function filterName(role) {
  if (role === "Client / Coach") return "Client Coach";
  return role;
}
function visibleScreens() {
  const query = search.value.trim().toLocaleLowerCase();
  return screens.filter((screen) => {
    const matchesRole = active === "All spaces" || filterName(screen.role).includes(active);
    const haystack = [screen.title, screen.role, screen.route, screen.summary, ...screen.features].join(" ").toLocaleLowerCase();
    return matchesRole && (!query || haystack.includes(query));
  });
}
function renderFilters() {
  filters.innerHTML = categories.map((category) => {
    const count = category === "All spaces" ? screens.length : screens.filter((screen) => filterName(screen.role).includes(category)).length;
    return `<button class="filter-button" type="button" data-category="${category}" aria-pressed="${active === category}"><span>${category}</span><span>${count}</span></button>`;
  }).join("");
  filters.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => {
    active = button.dataset.category;
    document.querySelector("#active-kicker").textContent = active === "All spaces" ? "ALL OMNISPORT SPACES" : active.toUpperCase();
    document.querySelector("#active-title").textContent = active === "All spaces" ? "Browse every page" : `${active} pages`;
    renderFilters();
    renderScreens();
  }));
}
function card(screen) {
  return `<article class="screen-card" tabindex="0" role="button" data-screen="${screen.id}" aria-label="Open ${screen.title}">
    <div class="card-image"><img src="${screen.image}" alt="" loading="lazy"><span class="image-badge">${screen.kind}</span></div>
    <div class="card-body"><div class="card-topline"><span class="role-label">${screen.role}</span><code class="route-label">${screen.route}</code></div><h3>${screen.title}</h3><p>${screen.summary}</p><div class="card-footer"><span>${screen.features.length} page elements mapped</span><span aria-hidden="true">↗</span></div></div>
  </article>`;
}
function renderScreens() {
  const results = visibleScreens();
  grid.innerHTML = results.map(card).join("");
  document.querySelector("#result-count").textContent = `${results.length} screens`;
  document.querySelector("#empty-state").hidden = results.length > 0;
  grid.querySelectorAll("[data-screen]").forEach((element) => {
    const open = () => openScreen(element.dataset.screen, true);
    element.addEventListener("click", open);
    element.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); } });
  });
}
function openScreen(id, updateUrl = false) {
  const screen = screens.find((item) => item.id === id);
  if (!screen) return;
  document.querySelector("#dialog-role").textContent = `${screen.role} · ${screen.kind}`;
  document.querySelector("#dialog-title").textContent = screen.title;
  const image = document.querySelector("#dialog-image");
  image.src = screen.image;
  image.alt = `${screen.title} visual reference`;
  document.querySelector("#dialog-route").textContent = screen.route;
  document.querySelector("#dialog-description").textContent = screen.summary;
  document.querySelector("#dialog-features").innerHTML = screen.features.map((feature) => `<li>${feature}</li>`).join("");
  const source = document.querySelector("#dialog-source");
  if (screen.source) {
    source.href = screen.image;
    source.textContent = "Open full image reference ↗";
    source.hidden = false;
  } else {
    source.hidden = true;
  }
  if (updateUrl) history.pushState({screen: id}, "", `?screen=${encodeURIComponent(id)}`);
  if (!dialog.open) dialog.showModal();
}
function closeScreen() {
  if (dialog.open) dialog.close();
  if (new URLSearchParams(location.search).has("screen")) history.pushState({}, "", location.pathname);
}

document.querySelector("#screen-count").textContent = screens.length;
document.querySelector("#concept-count").textContent = screens.filter((screen) => screen.kind === "Generated concept").length;
document.querySelector("#close-dialog").addEventListener("click", closeScreen);
dialog.addEventListener("click", (event) => { if (event.target === dialog) closeScreen(); });
dialog.addEventListener("close", () => { if (new URLSearchParams(location.search).has("screen")) history.replaceState({}, "", location.pathname); });
search.addEventListener("input", renderScreens);
window.addEventListener("popstate", () => {
  const id = new URLSearchParams(location.search).get("screen");
  if (id) openScreen(id); else if (dialog.open) dialog.close();
});
renderFilters();
renderScreens();
const selected = new URLSearchParams(location.search).get("screen");
if (selected) openScreen(selected);
