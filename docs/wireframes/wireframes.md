# Silk Road Kitchen — wireframes and user flow

These text wireframes record the screens requested in Homework 13. Boxes and labels describe layout, not final colours or imagery. The Home screen uses the approved cream and terracotta visual treatment in the app implementation.

## Home

```text
┌──────────────────────────────┐
│ Silk Road Kitchen            │
│ ┌──────────────────────────┐ │
│ │    Restaurant image      │ │
│ └──────────────────────────┘ │
│ Open daily · 11:00–23:00     │
│ ┌──────────────────────────┐ │
│ │       Book a table       │ │
│ └──────────────────────────┘ │
│ ┌──────────────────────────┐ │
│ │        View menu         │ │
│ └──────────────────────────┘ │
│ Home       Menu     Bookings │
└──────────────────────────────┘
```

## Menu

```text
┌──────────────────────────────┐
│ Menu                         │
│ Search dishes...             │
│ Plov                         │
│ [photo]  Wedding plov        │
│          65,000 UZS          │
│ Salads                       │
│ [photo]  Achichuk            │
│          18,000 UZS          │
│ Home       Menu     Bookings │
└──────────────────────────────┘
```

## Dish details

```text
┌──────────────────────────────┐
│ ‹ Menu                       │
│ [         dish photo       ] │
│ Wedding plov                 │
│ Main · 65,000 UZS            │
│ Preparation: 60 minutes      │
│ Rice, carrots, beef...       │
│ ┌──────────────────────────┐ │
│ │      Add to pre-order    │ │
│ └──────────────────────────┘ │
│ Home       Menu     Bookings │
└──────────────────────────────┘
```

## Book a table

```text
┌──────────────────────────────┐
│ Book a table                 │
│ Date       [ Friday      ▾ ] │
│ Time       [ 19:00       ▾ ] │
│ Guests     [ − ] 4 [ + ]     │
│                              │
│ ┌──────────────────────────┐ │
│ │    Check availability   │ │
│ └──────────────────────────┘ │
│ Home       Menu     Bookings │
└──────────────────────────────┘
```

## Availability result

```text
┌──────────────────────────────┐
│ Table available              │
│ Friday · 19:00 · 4 guests    │
│ Table 8 · 4 seats            │
│                              │
│ [ Continue to pre-order ]    │
│                              │
│ If unavailable:              │
│ 18:30 [Choose] 19:30 [Choose]│
└──────────────────────────────┘
```

## Pre-order

```text
┌──────────────────────────────┐
│ Your pre-order               │
│ Wedding plov  65,000 UZS  [−][+]│
│ Achichuk      18,000 UZS  [−][+]│
│ Achichuk      18,000 UZS  [−][+]│
│ Total         101,000 UZS    │
│ Order by 17:00 (2h before)   │
│                              │
│ [ Continue to confirmation ] │
└──────────────────────────────┘
```

## Booking confirmation

```text
┌──────────────────────────────┐
│ Booking confirmed            │
│ Confirmation: SRK-1042       │
│ Friday · 19:00 · 4 guests    │
│ Table 8                      │
│ 1 Wedding plov               │
│ 2 Achichuk                   │
│ Total: 101,000 UZS           │
│ [ View my bookings ]         │
│ Home       Menu     Bookings │
└──────────────────────────────┘
```

## My bookings

```text
┌──────────────────────────────┐
│ My bookings                  │
│ Friday · 19:00 · 4 guests    │
│ Confirmed · SRK-1042         │
│ 1 plov, 2 salads             │
│ [ Details ] [ Cancel ]       │
│                              │
│ Home       Menu     Bookings │
└──────────────────────────────┘
```

## User flow — four guests, Friday 19:00, one plov and two salads

```mermaid
flowchart TD
    H[Home] -->|Tap Book a table| B[Choose Friday, 19:00, 4 guests]
    B -->|Tap Check availability| C{A suitable table is free?}
    C -->|Yes| P[Pre-order]
    C -->|No| A[Suggested available times]
    A -->|Choose another time| B
    P -->|Add 1 plov| P
    P -->|Add 2 salads; review total| D{At least 2 hours before booking?}
    D -->|No| P
    D -->|Yes, tap Continue| I[Enter name and phone]
    I -->|Tap Confirm booking| F[Booking confirmed with number]
    F -->|Tap View my bookings| M[My bookings]
```
