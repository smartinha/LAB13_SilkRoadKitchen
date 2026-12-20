# Requirements — Find a table

## Scope
Implement Phase 3 of the roadmap: collect a requested date, time, and guest count; find a suitable free table in local mock data; and suggest other times if none is free.

## Requirements
1. The guest can choose a date, time, and party size using clear, large controls.
2. Local sample restaurant tables include capacities of 2, 4, and 6 seats.
3. A booking slot lasts two hours. A table is available when it seats all guests and has no overlapping requested or confirmed booking.
4. Cancelled bookings do not block a table.
5. Availability checks and suggested slots are calculated from local sample data; no server is introduced.
6. If a table is available, show the selected date/time, guest count, and table number and let the guest continue to the next step.
7. If no table is available, show alternative times on the same date in 30-minute increments.
8. The booking tab remains available and the interface follows the approved large-control, warm-colour design.

## Decisions
- Use local mock tables with 2, 4, and 6 seats.
- Reserve each booking for two hours.
- Offer alternatives every 30 minutes on the requested date.
- Guest details and permanent saving belong to a later phase.

## Context
See `specs/mission.md`, `specs/tech-stack.md`, `specs/roadmap.md`, and `docs/wireframes/wireframes.md`.
