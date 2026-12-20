# Requirements — Pre-order

## Scope
Implement Phase 4: allow guests to choose dishes and quantities for their selected table slot, calculate subtotals and total in UZS, and enforce the two-hour kitchen cutoff.

## Requirements
1. Receive the selected date, time, guest count, and table from the availability step.
2. Show local menu dishes with prices and controls to add or remove quantities.
3. Require at least one item; the same menu dish is represented once with its quantity.
4. Show each line subtotal and a total in UZS.
5. A pre-order can be submitted only when the booking begins at least two hours in the future.
6. Show the latest kitchen start time, calculated from the booking time minus the longest selected dish preparation time.
7. If the two-hour deadline has passed, explain that the booking is too soon to pre-order and allow the guest to return and choose another time.
8. Continue to a confirmation step with the booking and pre-order details.
9. Keep booking and order data local; no server or payment is introduced.

## Decisions
- Wedding plov: 65,000 UZS, 60 minutes preparation.
- Achichuk salad: 18,000 UZS, 10 minutes preparation.
- Earliest allowed pre-order: two hours before booking.
- Kitchen start time: booking time minus the longest preparation time in the order.
- One order line per dish with an editable quantity.

## Context
See `specs/mission.md`, `specs/tech-stack.md`, `specs/roadmap.md`, and `docs/wireframes/wireframes.md`.
