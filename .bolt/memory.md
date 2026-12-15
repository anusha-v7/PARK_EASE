# Project memory

## Product intent & audience

- **ParkEase**: parking spot discovery and booking web app for Bengaluru, Karnataka, India.
- Imported, partially developed codebase; user wants to continue from existing code, never rebuild.
- Audience: drivers searching, comparing, and reserving parking across Bengaluru areas (central, north/south/east/west zones).

## Brand personality & voice

- Utility-focused, straightforward product copy; location names follow "Area – Zone Bengaluru" pattern (e.g., "MG Road – Central Bengaluru").
- No strong brand voice established yet.

## Visual design & UX direction

- Static site: HTML/CSS/vanilla JS, no framework, no build step.
- Existing theme, color palette, animations, navigation, and responsive design must be preserved exactly — treat as locked.
- Real photographs for location images (multi-level garages, street parking, commercial/residential lots); avoid illustrations and repeated images. Vary image per location by area character.
- Prices currently display in dollars; map popups may still show "Demo Location" — legacy inconsistencies noted, not yet addressed.

## Decisions, constraints & rationale

- **Data architecture**: single mock data layer in `js/data.js` shaped like future DB tables; services in `services/`; all pages (find-parking, details, booking, dashboard, bookings) read locations from this one file — updating it propagates to cards, dropdowns, filters, map markers.
- Map: Leaflet (with Google Maps directions links), coordinates sourced from data file. Do not introduce new map services or API keys.
- Bookings/auth persist in browser storage only (no real backend yet).
- **Locked functionality**: slot availability/status logic (available/occupied/reserved), booking/reservation flow, search & filters, vehicle info, pricing/payment, dashboard, login/registration, navigation, responsive design, backend/DB structure.
- **Bengaluru change scope (approved)**: only location names, addresses, coordinates, and images in `js/data.js` plus minimal hardcoded homepage references. Preserve data fields and IDs.
- **Currently implemented (6 of 12 requested)**: MG Road, Brigade Road, Indiranagar, Koramangala, Whitefield, Electronic City — with area names, Bengaluru/Karnataka addresses + PIN codes, correct coordinates, real photos.
- **Remaining 6 requested but not yet added**: Jayanagar, Malleshwaram, Yeshwanthpur, Hebbal, Marathahalli, Rajajinagar (adding means expanding the demo data array; user must approve).
- Standing constraint: no file modifications, deletions, renames, or rewrites without explicit user approval; smallest possible diffs only.

## Open questions & assumptions

- Approve adding the remaining 6 locations to the data array?
- Should prices convert from dollars to INR (₹)? Out of scope so far.
- Map popups still say "Demo Location" — update to Bengaluru names?
- No visual/browser verification done yet; image loading should be checked in a real browser.
- How location data will eventually migrate from mock `js/data.js` to a real backend/database is undecided.