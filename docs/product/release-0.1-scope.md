# Navo 0.1 — approved release scope

Owner approved 18 December 2026. Base: main `2c739f9d7587bcff9eb03305e8014c07b17aa08a`.

**Product promise:** Build a realistic, adaptable family city day plan using weather preferences, budget and selected activities.

**Included:** Basel and Barcelona only; simple travel dates and generic example starting locations; activity search/filter/favorites, day planning, estimated budgets, deterministic recommendation rationale, local persistence, weather/manual fallback, schematic stops and external navigation links, existing compact food/checklist/itinerary and appropriately bounded practical information, English/German, mobile responsiveness and accessible core journeys.

**Excluded:** accounts, backend, cloud synchronization, booking, payments, monetization, more cities, native app, PWA enhancements, generative AI, user analytics integrations, major visual rebrand.

Release gates: native currencies and feasible recommendation budgets; flexible dates and generic release data; mobile overflow and accessible controls; current sources/visual provenance; live and failed-network map/weather behavior; complete asset and deployed preview checks; 3–5 actual pilot testers; owner approval to publish. Do not claim live optimal routing or predictive accuracy. No merge or deployment implied by approving implementation.

## Phase 1 increment 1

Currency and budget correction: EUR costs in Barcelona are not converted; CHF figures use a clearly approximate conversion. Both automatic recommendation surfaces account for food estimates and preserve selected activities. A plan exceeding the estimate is flagged and cannot be auto-applied; manual edits remain possible. Fit scores are heuristic, not confidence percentages. Relative travel dates and public-safe sample data remain the next increment.

Validation: previous four verification scripts plus `npm run verify:release-budget` (64 auto-plan scenarios, selected preservation, currencies, preference budget). Local production preview checked at desktop 1440×940 and mobile 390×844; currency display, warning, apply guard, reload, affordable plan application and destination switch passed. Full binary asset checkout and external live service QA remain pending.

## Phase 1 increment 2

Trip setup: editable start date and 1–5 days, destination-local defaults, relative day slots, existing stored plans migrated without losing selections, local persistence independently per destination. Displayed dates and weather filtering use selected dates. Shortening a trip hides later slots without deleting them. Five-day trip budget remains an explicitly labeled example (not a personalized trip estimate). Day estimates include activities, lunch and snacks, not the entire travel cost. Original trip-specific reservation/journey details removed from current application data and replaced with generic sample starting points; Basel's approximate city reference uses the existing city weather coordinates and needs full route-data QA. Historical Git history and all binary assets have not been independently reviewed or rewritten.

Validation: `npm run verify:release-trips`, existing four checks and release-budget check all pass. Desktop 1440×940 and mobile 390×844: old plan migration, selected dates and duration, mocked forecast filtering to the chosen dates, date and plan persistence, destination isolation, both currency behaviors and budget warnings verified in Chromium. Live forecast and tile services remain a separate release gate. Date and budget code-level remediation is staged; full acceptance still requires full checkout, independent review and deployed-preview QA.
