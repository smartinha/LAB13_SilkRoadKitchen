# Requirements — My Bookings

## Scope
Implement Phase 6: read locally saved bookings, show their details and statuses, and allow a guest to cancel a confirmed booking.

## Requirements
1. Read bookings from the local AsyncStorage repository.
2. Show all bookings with date, time, guest count, confirmation number, and status.
3. Let the guest open a booking to see its table, contact name, pre-order quantities, and total.
4. Let the guest cancel a confirmed booking with a clear action and confirmation step.
5. Cancellation updates the local record to `cancelled`; it does not delete it.
6. Cancelled bookings do not block a table in the availability check.
7. Show a clear empty state when the guest has no bookings.
8. Keep the tab bar and the established accessible visual style.

## Decisions
- Show all booking records, including cancelled bookings.
- Cancellation preserves the record and changes its status so the table can be offered again.
- No refund flow exists because this MVP has no online payment.

## Context
See `specs/mission.md`, `specs/tech-stack.md`, `specs/roadmap.md`, and `docs/wireframes/wireframes.md`.
