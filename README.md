# angular-tech-test

A small flight-booking app used as a technical test. It is built with Angular 22, Angular Material and Yarn 4.

The app has a **Home** page, a **Booking** page and a **menu** to navigate between them. The Booking page is where the exercise happens.

## Requirements

- Node.js `^22.22.3`, `^24.15.0` or `>=26`
- Yarn 4.12 (`corepack enable` picks the right version from `package.json`)

## Getting started

```sh
yarn install
yarn start        # dev server on http://localhost:4200
yarn test         # unit tests (Vitest)
yarn build        # production build
```

Yarn is configured with `nodeLinker: node-modules` (see `.yarnrc.yml`). Use Yarn only; do not use npm.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/app.ts` | Root component: menu plus router outlet |
| `src/app/app.routes.ts` | Routes: `/` is Home, `/booking` is Booking |
| `src/app/layout/menu/` | Toolbar menu linking Home and Booking |
| `src/app/features/home/` | Short description of the application |
| `src/app/features/booking/` | Booking page (template ready, logic to implement) |
| `src/app/features/summary/` | Summary page (template ready, logic and route to implement): price and selection, with a way to change them |
| `src/app/core/pricing/pricing.service.ts` | Service that retrieves prices |
| `src/app/core/pricing/prices.json` | Price listing used for the mock data |

## The exercise

### Goal

Build the Booking page so a user can select some options and request a price. The prices come from a service that must return hardcoded mock data. Once the price is retrieved, the user is taken to a separate **Summary** page that shows the price and what they selected, and lets them change their selection.

### Starting point

- `booking.html` is already written with Angular Material components: a class select, a checked-bags field, a lounge access checkbox, a "Get price" button and a "Your price" card. It has no bindings. `src/app/features/summary/` contains an empty `Summary` component with a Material template (no bindings, no route); you implement it and add the route.
- `booking.ts` is an empty component. All the logic is for you to write.
- `PricingService.getPrice(query)` currently makes an HTTP GET to `url = 'TBD'`. The API does not exist, so this call fails.
- `prices.json` lists prices for each class, number of bags and lounge access. Its structure is fixed; the values are provided by the reviewer.

### Tasks

1. **Mock the service.** Make `PricingService.getPrice` return data from `prices.json` instead of calling the API. Keep the same method signature and the same return type (`Observable<Price>`), so the real API can replace the mock later with no change in the component.
2. **Compute the price.** The price is the sum of the class price, the bags price and the lounge price, in the currency given by the file.
3. **Build the form.** Bind the inputs in `booking.html` to a form (reactive or template-driven; your choice) and import what you need.
4. **Call the service** when the user submits the form.
5. **Handle the states on the Booking page.** Show a loading indicator while the price is being fetched and an error message when the service fails. Only navigate once the price has been retrieved successfully.
6. **Implement the Summary page** (the empty `Summary` component, routed for example at `/summary`). After a successful call, navigate to it. It must show:
   - the price and currency,
   - what the user selected: class, number of checked bags and lounge access.
7. **Let the user change their selection.** The Summary page offers a way to go back to the Booking form, with the form pre-filled with the previous selection. Submitting again retrieves a new price and shows the updated Summary. You choose how the selection is shared between pages (for example a service, router state or query params), and you should be able to justify the choice.
8. **Handle direct access.** If the Summary page is opened with no selection (for example after a page refresh or by typing the URL), redirect to the Booking page or show a clear message with a link back.
9. **Write tests** for the service, the Booking component and the Summary component.

### Rules

- Use Angular 22 features already used in the project: standalone components, `inject()`, and signals where they fit. Do not add NgModules.
- Add the Summary page to the router; the menu does not need a link to it, because it is reached after booking.
- Keep the template free of business logic. Calculations belong in the service or the component class, not in `booking.html`.
- Components must not read `prices.json` or call `HttpClient` directly; they depend on `PricingService` for prices.
- Keep the `PricingService.getPrice` signature unchanged. The mock must be easy to swap for the real HTTP call.
- Use Angular Material components for the UI. Do not add other UI libraries.
- Validate inputs: the bags count must be between 0 and 5, and a class must be selected.
- Do not edit the structure (keys) of `prices.json`. Do not hardcode prices in the code.
- Use Yarn for every command and dependency. If you add a dependency, explain why.
- Use strict TypeScript. No `any`.
- `yarn build` and `yarn test` must pass before you submit.
- Commit your work in small, clear commits.

### What is assessed

- Separation between the component, the service and the data
- Correct and readable use of Angular (forms, signals, RxJS, change detection)
- Handling of loading, error and missing-selection states
- The flow between pages: submit, summary, change and resubmit
- State management with signals: shared state held in signals, derived values in `computed`, and tests on both the state and the rendered result
- Quality and relevance of the tests
- Accessibility and general UX
- Code clarity and commit history

## Notes

- The production build inlines the Google Fonts used by Angular Material, so it needs internet access.
- Mock data should not appear in the component code. The only place that knows about the mock is `PricingService`.
