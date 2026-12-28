# EventHub

EventHub is a small Angular application for a student association. Visitors can browse the events, filter them by category, open the details of an event and choose their favorites.

The application runs only in the browser. The events are stored in a TypeScript file (`src/app/data/events.ts`), so there is no API or database.

## Versions

- Angular 21.2
- TypeScript 5.9
- Node.js 22 or 24 (versions supported by Angular 21)

## Install and run

```bash
npm install
npm start
```

Then open http://localhost:4200 in the browser.

## Components

- **Header**: shows the application title and the navigation menu. The link of the current page is highlighted.
- **EventList**: shows the list of events and the category filter. It also updates the favorites and their counter.
- **EventCard**: shows one event received from EventList. It tells EventList when the favorites button is clicked.
- **EventDetails**: reads the id from the URL and shows all the information of the event, or a message if the id does not exist.
- **NotFound**: shown when the URL does not match any route.
- **About**: a short presentation page, loaded only when the user opens it.

## Structure

```
src/app/
├── app.ts / app.html      root component (Header + router-outlet)
├── app.routes.ts          routes
├── app.config.ts
├── data/
│   ├── events.ts          EventItem interface and list of events
│   └── favorites.ts       Signal with the ids of the favorites
├── header/
├── event-list/
├── event-card/
├── event-details/
├── about/
└── not-found/
```

## Completed features

- List of 6 events in 3 categories, including 3 free events
- Category filter (the Meetup category has no event yet, so it shows "No events available")
- Add and remove favorites, with a counter
- Details page for each event, with a message for an invalid id
- Navigation menu with the active page highlighted
- Redirect from the empty URL to `/events` and a page for unknown URLs
- About page loaded with `loadComponent()`
- Layout for desktop and mobile
- Page transitions with `withViewTransitions()`, CSS animations and a moving background

The two fonts (Bricolage Grotesque and DM Sans) come from Google Fonts. Without internet, the page uses Arial.

The favorites are kept while the application is open. They are reset when the page is reloaded.

## Screenshots

Images to add in `docs/screenshots/`:

1. _Event list (desktop)_: `![Event list](docs/screenshots/event-list.png)`
2. _Category filter with a favorite_: `![Filter and favorites](docs/screenshots/filter-favorites.png)`
3. _Event details_: `![Event details](docs/screenshots/event-details.png)`
4. _Mobile view_: `![Mobile view](docs/screenshots/mobile.png)`
