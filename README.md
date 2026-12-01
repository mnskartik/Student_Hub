# Student Life Hub

> Everything a student needs to learn, grow and organize.

Student Life Hub is an open-source platform designed to make everyday student life easier. It brings study resources, career opportunities, productivity tools, and student community features together in one place.

## Vision

Build a free, welcoming, student-first platform that helps learners:

- Find and share useful study resources.
- Discover jobs, internships, scholarships, and events.
- Organize schedules, tasks, and academic goals.
- Connect with students and learn together.

## Project status

🚧 MVP development. The initial web application shell is in place.

This project is being built in the open. Contributions, ideas, feedback, and documentation improvements are welcome.

## MVP scope

The first release aims to include:

1. Authentication and student profiles
2. Study resources with search and categories
3. Jobs and internship listings
4. Personal planner: tasks, schedule, and deadlines
5. Basic community: posts, comments, and reactions
6. Bookmarks and a personal dashboard

Features such as real-time chat, video study rooms, AI recommendations, and native mobile apps are planned for later phases.

## Suggested stack

- Web: Next.js + TypeScript
- UI: Tailwind CSS
- API: Node.js + Express
- Database: MongoDB + Mongoose
- Authentication: Firebase Auth or a secure server-side auth solution
- Web deployment: Vercel
- API deployment: Render or another suitable host

The stack may evolve through community discussion.

## Getting started

The web app lives in [`apps/web`](apps/web) and is built with Next.js (App Router), TypeScript and Tailwind CSS.

### Prerequisites

- [Node.js](https://nodejs.org/) 20.9 or newer (LTS recommended)
- npm 10 or newer (bundled with Node.js)

### Run locally

```bash
git clone https://github.com/<your-username>/student-life-hub.git
cd student-life-hub/apps/web
npm install
npm run dev
```

Open <http://localhost:3000> in your browser. Pages reload automatically as you edit files in `src/`.

### Available scripts

Run these from `apps/web`:

| Command                | Description                             |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | Start the development server            |
| `npm run build`        | Create a production build               |
| `npm run start`        | Serve the production build              |
| `npm run lint`         | Lint the code with ESLint               |
| `npm run typecheck`    | Type-check the code with TypeScript     |
| `npm run format`       | Format all files with Prettier          |
| `npm run format:check` | Check formatting without changing files |

Before opening a pull request, please make sure `npm run lint`, `npm run typecheck`, `npm run format:check` and `npm run build` all pass.

### Web app structure

```text
apps/web/src/
├── app/              # Routes: landing page, dashboard, resources, career, community, planner
├── components/       # Shared UI (site header, footer, placeholders)
└── lib/              # Shared helpers (navigation config)
```

New to the project? Also read the documents in `/docs`, check the roadmap and open issues, and follow [`CONTRIBUTING.md`](CONTRIBUTING.md).

## Repository structure (planned)

```text
student-life-hub/
├── apps/
│   ├── web/
│   └── mobile/          # Later
├── server/
├── packages/
│   └── shared/
├── docs/
├── .github/
├── README.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── SECURITY.md
└── LICENSE
```

## Community and safety

- Read [Code of Conduct](CODE_OF_CONDUCT.md).
- Report security issues privately as described in [Security](SECURITY.md).
- See [Contributing](CONTRIBUTING.md) to help.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).

## Disclaimer

Student Life Hub is an independent community project. Listings and resources may be submitted by users. Always verify job, internship, scholarship, and event details with the original provider before applying or sharing personal information.
