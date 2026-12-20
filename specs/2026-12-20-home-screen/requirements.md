# Requirements — Home screen

## Scope
Build Phase 1 from `specs/roadmap.md`: a runnable Expo app shell with Home, Menu, and My Bookings tabs. This phase implements the Home screen and simple placeholder destinations for the other tabs. Menu, booking, and persistence behavior belong to later phases.

## User and context
Guests need a clear starting point to browse the restaurant menu or begin a table booking. The manager wants large, clear controls that are easy for older family members to use.

## Requirements
1. The app starts on the Home tab and shows the Silk Road Kitchen name.
2. Home shows a local hero image or tasteful local placeholder, opening hours (daily 11:00–23:00), and two primary actions: “Book a table” and “View menu”.
3. “View menu” opens the Menu tab. “Book a table” opens the booking flow entry point, represented by a clearly labelled Phase 3 placeholder until that phase is implemented.
4. A persistent bottom tab bar provides Home, Menu, and My Bookings destinations.
5. Use a warm terracotta and cream palette with readable contrast. Primary buttons have at least 56 points of height and at least 18 point text.
6. The shell uses Expo Router and TypeScript and must be runnable with the documented Expo command.
7. Do not add a new library beyond the approved stack for this phase.

## Decisions
- Design: warm terracotta and cream; large controls.
- Hero: local placeholder until a restaurant photograph is supplied.
- Menu and My Bookings tabs may show brief “coming in a later phase” content in this phase.
- No account, network service, or online payment is part of this phase.

## Context
See `specs/mission.md`, `specs/tech-stack.md`, `specs/roadmap.md`, and the Home wireframe in `docs/wireframes/`.
