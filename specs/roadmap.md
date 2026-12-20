# Roadmap

Phases are small vertical slices. Each phase gets a branch and an approved feature folder containing `plan.md`, `requirements.md`, and `validation.md` before implementation.

## Phase 1 — Home and navigation
- [x] Start from an Expo Router tabs project and remove template example screens.
- [x] Add Home, Menu, and My Bookings tabs.
- [x] Show restaurant name, hero placeholder, opening hours, and large Book a table and View menu buttons.

## Phase 2 — Menu and dish details
- [x] Add typed local menu data with categories, UZS prices, descriptions, preparation times, and local illustrations.
- [x] Group the menu by category.
- [x] Open a dish details screen from a menu item.

## Phase 3 — Find a table
- [x] Let a guest choose date, time, and guest count.
- [x] Find a table with enough seats that has no overlapping active booking.
- [x] Show availability or suggest another available time.

## Phase 4 — Pre-order
- [x] Add one or more menu items and edit their quantities.
- [x] Show item subtotals and the total in UZS.
- [x] Require submission at least two hours before the booking.
- [x] Compute when kitchen preparation should start from the longest preparation time.

## Phase 5 — Confirm and save booking
- [x] Collect customer name and phone number.
- [x] Create a booking and its pre-order with a confirmation number.
- [x] Save and reload bookings with AsyncStorage.
- [x] Show a booking confirmation with date, time, guests, table, items, and total.

## Phase 6 — My Bookings
- [x] List saved bookings and their statuses.
- [x] Show booking details and allow cancellation.
- [x] Keep cancelled bookings from blocking table availability.

Later (not planned yet): online payment, reviews, loyalty points, accounts, cloud synchronization, and staff tools.
