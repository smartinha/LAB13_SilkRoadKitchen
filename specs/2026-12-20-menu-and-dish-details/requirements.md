# Requirements — Menu and dish details

## Scope
Implement Phase 2 of the roadmap: typed local menu data, a category-grouped menu, and a dish details screen.

## Requirements
1. Menu data is defined as typed local TypeScript data and follows the `MenuItem` model in `specs/tech-stack.md`.
2. Include at least one main dish and one salad from the agreed example: plov at 65,000 UZS and salad at 18,000 UZS.
3. Show each item under its category with a local illustration or placeholder, name, and clearly formatted price in UZS.
4. Selecting a menu item opens a details screen with its image/illustration, name, category, price, description, and preparation time in minutes.
5. Keep the existing tab bar available on the Menu screen. A detail screen may use a back button instead of the tab bar.
6. Use large readable text, accessible controls, the approved warm palette, Expo Router, and React Native StyleSheet.
7. Do not add a library beyond the approved tech stack.

## Decisions
- Start with sample dishes from the wireframe: plov, 65,000 UZS; salad, 18,000 UZS.
- Use local illustrations or placeholders until restaurant food photography is supplied.
- Add-to-pre-order behavior belongs to Phase 4; the detail screen may show a disabled or clearly labelled future action if needed.

## Context
See `specs/mission.md`, `specs/tech-stack.md`, `specs/roadmap.md`, and `docs/wireframes/wireframes.md`.
