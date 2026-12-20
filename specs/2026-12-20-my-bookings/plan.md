# Plan — My Bookings

1. Load saved bookings from the AsyncStorage repository when the screen opens and when it regains focus.
2. Render a readable list with booking date, time, guest count, number, and status; include an empty state.
3. Add a details view with table, customer name, pre-order, and total.
4. Add a guarded cancellation action that updates the saved record to `cancelled`.
5. Ensure availability ignores cancelled reservations.
6. Run the TypeScript check and Expo web export; compare with `requirements.md` and update the roadmap when checks pass.
