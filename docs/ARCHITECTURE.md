# Architecture Notes

## Initial architecture

Use a modular monolith for the MVP: one web application and one API service with clearly separated feature modules. Avoid microservices until there is a real need.

## Planned components

### Web
- Next.js
- TypeScript
- Tailwind CSS
- Shared UI components
- Responsive and accessible pages

### API
- Node.js
- Express
- TypeScript
- Feature-based routes, controllers, services, and validation

### Data
- MongoDB
- Mongoose schemas
- Indexes for common search and filtering fields

### Authentication
Choose one approach before implementation:
- Firebase Authentication with server-side token verification, or
- A custom auth system with secure sessions and password handling

Do not mix multiple auth approaches without a clear reason.

## Suggested API modules
- `auth`
- `users`
- `resources`
- `opportunities`
- `planner`
- `community`
- `moderation`
- `bookmarks`

## Important design rules
- Enforce authorization on the server, not only in the UI.
- Private planner data must not be publicly readable.
- Validate and sanitize user input.
- Use pagination for lists.
- Add rate limits to authentication, posting, and reporting endpoints.
- Store uploaded files in object storage; do not rely on local server disk in production.
- Keep API response formats consistent.
- Track source and submission date for career listings.
