# Requirements — Confirm and save booking

## Scope
Implement Phase 5: collect guest contact details, create a booking and its pre-order, store them on the device, and show a confirmation number and full summary.

## Requirements
1. Continue the selected date, time, guest count, table, and order from the preceding steps.
2. Ask for the guest's name and phone number. Store these fields in the booking record; do not create a separate account or profile.
3. Confirm only when all booking details, valid contact fields, and at least one pre-order line are present.
4. Create a booking with a unique local ID, confirmation number, and `confirmed` status and attach its pre-order.
5. Save and reload bookings on the device using AsyncStorage.
6. Display the confirmation number, date, time, guest count, table, item quantities, and total in UZS.
7. Present the pre-order as sent to the kitchen in the local demo flow; no network notification is available in the no-server MVP.
8. Keep the flow simple, accessible, and consistent with the existing design.

## Decisions
- Store the guest name and phone on each booking, without a separate customer profile.
- Persist local bookings with the approved AsyncStorage choice.
- Use a readable confirmation number such as `SRK-1042`, avoiding collisions with existing local bookings.
- No payment, account sign-in, or server calls.

## Context
See `specs/mission.md`, `specs/tech-stack.md`, `specs/roadmap.md`, and `docs/wireframes/wireframes.md`.
