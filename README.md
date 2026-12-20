# Silk Road Kitchen — mobile app

Silk Road Kitchen is a busy family restaurant in Tashkent. On Friday and Saturday
evenings every table is taken, and guests wait 40 minutes for plov that takes an
hour to cook. The restaurant wants a mobile app.

## Input from stakeholders

- **Dilshod (owner)** wants fewer empty tables from people who book and never come,
  and wants guests to order their main dishes in advance so the kitchen can start on time.
- **Malika (head chef)** needs pre-orders at least 2 hours before the booking, and
  wants to see each dish and its quantity, not just a total price.
- **Aziza (manager)** wants a simple app that her parents could use: big buttons,
  few steps, clear prices in UZS. It must work on both Android and iPhone.
- **Guests** told us: "I want to see the menu with photos and prices, pick a time,
  and know for sure that my table is booked."

## Run the app

Use Node.js 22.13 or newer and pnpm:

```sh
pnpm install
pnpm start
```

Open the QR code in Expo Go, or press `w` to run the web version. The app uses
local sample dishes, tables, and AsyncStorage bookings; booking and pre-order
data do not sync to a restaurant server.

To check TypeScript:

```sh
pnpm exec tsc --noEmit
```
