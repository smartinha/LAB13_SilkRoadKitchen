# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early and keep the code understandable. |
| Framework | React Native with Expo | One app can run on Android and iPhone. |
| Navigation | Expo Router with tabs and stack screens | File-based routing is part of the Expo starter. |
| Data | Typed mock data in TypeScript files | The MVP has no server; menu items and tables are local sample data. |
| Saving bookings | AsyncStorage on the phone | Bookings remain available after the app closes without a server. |
| Styling | React Native `StyleSheet` | Keep styles local and simple; use warm restaurant colours, high contrast, large text, and touch targets at least 56 points high. |

## Data model

- `Customer`: `id: string`, `name: string`, `phone: string`.
- `RestaurantTable`: `id: string`, `number: number`, `seats: number`.
- `Booking`: `id: string`, `confirmationNumber: string`, `customerId: string`, `tableId: string`, `date: string`, `time: string`, `guestCount: number`, `status: BookingStatus`, `preOrder?: PreOrder`.
- `BookingStatus`: `"requested" | "confirmed" | "cancelled"`.
- `PreOrder`: `items: OrderItem[]`; methods/helpers compute total price in UZS and latest kitchen start time.
- `OrderItem`: `menuItemId: string`, `quantity: number`; subtotal is menu item price multiplied by quantity.
- `MenuItem`: `id: string`, `name: string`, `category: string`, `priceUzs: number`, `preparationTimeMinutes: number`, `description: string`, `image: string`.
- A customer has many bookings; each booking has one customer and one table. A table can be booked for different time slots. A booking may have zero or one pre-order. A pre-order owns one or more order items. An order item refers to one menu item, and a menu item can be used in many order items.

## Running the app
- `npx expo start`, then scan the QR code with Expo Go, or press `w` to open the app in a web browser.
- `npx tsc --noEmit` must pass before a phase is considered complete.

## What we are not using
- No backend server or database in the first version.
- No online payment provider, analytics service, or extra state-management library.
