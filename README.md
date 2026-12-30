# StudentWell — Smart University Support Portal

StudentWell is a professional, responsive university self-service support portal created for **ServiceNow Co-Innovation Day — Track 04: Self-Service Support Portal**.

It brings academic resources, accessibility assistance, campus permissions, AI guidance, alumni mentoring, and complaint tracking into one connected experience for students, faculty, administrators, and alumni.

## Product vision

University services are often scattered across departments and disconnected workflows. StudentWell creates a single, approachable support layer where students can find the right resource, submit a request, understand its status, and receive help without needing to search across multiple systems.

The prototype is designed as a polished enterprise SaaS experience that can be demonstrated today and connected to ServiceNow workflows in a future production implementation.

## Core features

### Faculty Notes

- Browse faculty learning resources in a card-based library.
- Search notes by title, subject, or faculty member.
- Filter notes by department.
- View a styled PDF preview for each resource.
- Download notes as PDF files.
- Faculty and administrators can upload sample notes through a validated form.
- New notes persist in localStorage for the demo.

### Accessibility Support

Students can request:

- Wheelchair and mobility assistance.
- Classroom accessibility support.
- Campus navigation assistance.
- Special academic support.

Each request records its location, details, priority, submission date, and status. The module also includes accessibility controls for high-contrast mode and adjustable interface text size.

### Centralized Permissions

Students can submit:

- Leave requests.
- Event participation requests.
- Academic permissions.

The permissions workspace supports Pending, Approved, and Rejected states, displays approval history, and provides administrator actions to approve or reject pending requests.

### AI Assistant

StudentWell includes a conversational assistant that works in demo mode without an external AI key. It provides:

- Suggested questions.
- Quick actions.
- Contextual mock guidance for notes, permissions, accessibility support, and complaints.
- A persistent conversation history during the demo.
- Shortcuts into relevant service modules.

The assistant is structured so a real LLM or ServiceNow virtual agent can replace the mock response layer later.

### Alumni Help Desk

- Browse alumni profiles with department, graduation year, current role, company, and expertise.
- Ask alumni about placements, internships, careers, interviews, startups, and portfolios.
- Track question status.
- Display alumni responses.
- Switch to the Alumni role to respond to incoming questions.

### Complaint Registration and Tracking

- Register complaints using categories including Academics, Hostel, Infrastructure, Transport, Faculty, and Other.
- Validate required fields before submission.
- Automatically generate a unique complaint reference such as `SW-261210-K7P2`.
- Track Submitted, Under Review, In Progress, and Resolved states.
- Display a visual status timeline.
- Allow administrators to update complaint status.
- Keep complaint information scoped to the appropriate role in the UI.

## Demo roles

### Student

The student workspace includes the overview dashboard, faculty notes, accessibility requests, permissions, AI assistant, alumni questions, complaints, notifications, and activity history.

### Faculty

Faculty can browse resources, upload sample notes, and review the student-support experience from an educator perspective.

### Administrator

Administrators can review permission requests, approve or reject them, review complaint cases, update complaint statuses, upload notes, and monitor service activity.

### Alumni

Alumni can view the help desk, review incoming questions, and send responses to students.

## Recommended demo journey

1. Sign in as **Student**.
2. Browse **Faculty Notes** and search for a subject.
3. Submit an **Accessibility Support** request.
4. Submit a **Permission** request.
5. Ask the **AI Assistant** a question.
6. Send a question to an alumnus.
7. Register a complaint and copy the generated reference number.
8. Track the complaint in the complaints workspace.
9. Switch to **Administrator**.
10. Update the complaint status and approve or reject the permission request.
11. Switch back to **Student** and verify the updated status.

## Technology stack

- React
- TypeScript
- Vite
- Tailwind CSS integration
- Lucide React icons
- CSS design system for the premium navy-and-white interface
- Vitest for targeted utility testing
- Browser localStorage for demo persistence
- Mock ServiceNow-ready API service layer

## Architecture

```text
studentwell/
├── public/
│   └── manus-routes.json
├── src/
│   ├── App.tsx                 # Main application shell and feature views
│   ├── data.ts                 # Realistic seed/demo records
│   ├── main.tsx                # React entry point
│   ├── styles.css              # Responsive visual system and component styling
│   ├── types.ts                # Shared domain types
│   ├── utils.ts                # Persistence and ID/reference helpers
│   ├── utils.test.ts           # Complaint reference utility test
│   └── services/
│       └── api.ts              # ServiceNow-ready mock service layer
├── app.config.ts               # Project metadata
├── index.html
├── package.json
├── TODO.md
├── tsconfig*.json
└── vite.config.ts
```

## ServiceNow integration readiness

The frontend currently uses local mock services so the complete demo works without external credentials. The service layer is isolated in `src/services/api.ts` and provides clear replacement points for:

- ServiceNow case creation.
- Complaint creation and management.
- Permission approval workflows.
- Automatic department routing.
- Status tracking.
- Notifications.
- Alumni and accessibility support cases.

No API keys, credentials, or passwords are exposed in the frontend code.

A production integration can replace the mock functions with authenticated backend calls while keeping the UI and domain types stable.

## Persistence model

The demo uses browser localStorage with the `studentwell:` prefix for persistence across role switches and page refreshes. Persisted records include:

- Faculty notes.
- Accessibility requests.
- Permission requests.
- Complaint cases.
- Alumni questions and responses.
- Assistant messages.

This keeps the prototype self-contained while demonstrating state transitions and cross-role visibility.

## Local development

### Requirements

- Node.js 18 or newer.
- pnpm 10 or newer.

### Install dependencies

```bash
pnpm install
```

### Start the development server

```bash
pnpm dev
```

The development server runs on port `3000`.

### Create a production build

```bash
pnpm build
```

### Run tests

```bash
pnpm test
```

## Accessibility and responsive behavior

StudentWell is designed for keyboard-friendly use and responsive layouts. It includes:

- Semantic buttons and form controls.
- Visible focus states.
- Accessible labels for icon-only controls.
- High-contrast mode.
- Adjustable text size.
- Responsive sidebar navigation.
- Mobile layouts for cards, tables, forms, and assistant views.

## Portal showcase

The current prototype uses a calm navy-and-white visual language with service-specific accent colors and four role-aware dashboard experiences.

### Demo access

![StudentWell portal login and demo role selector](docs/screenshots/studentwell-login.png)

_Role selector for Student, Faculty, Administrator, and Alumni demo access._

### Student dashboard

![StudentWell Student dashboard](docs/screenshots/student-dashboard.webp)

_Student workspace with service cards, faculty notes, permissions, complaints, alumni replies, and activity summaries._

### Faculty dashboard

![StudentWell Faculty dashboard](docs/screenshots/faculty-dashboard.webp)

_Faculty role view for sharing resources and managing student support workflows._

### Administrator dashboard

![StudentWell Administrator dashboard](docs/screenshots/administrator-dashboard.webp)

_Administrator role view for reviewing permissions, complaints, notes, and operational activity._

### Alumni dashboard

![StudentWell Alumni dashboard](docs/screenshots/alumni-dashboard.webp)

_Alumni role view for mentoring students and responding to career and placement questions._

## Design direction

The visual language combines a navy university identity with calm blue, violet, emerald, amber, and rose service accents. The interface uses:

- A premium enterprise dashboard structure.
- Clear content hierarchy.
- Soft elevation and glass-like surfaces.
- Focused accent colors for status and service recognition.
- Responsive cards and tables.
- Friendly but professional microcopy.

## Validation completed

The project has been validated with:

- TypeScript production build.
- Vite production bundle.
- Targeted Vitest coverage for complaint reference generation.
- HTTP checks for the application entrypoint.
- Route manifest validation.
- Managed Preview visual verification.

## Repository

The project is maintained in GitHub at:

[github.com/Phaneendra-2006/studentwellbeing](https://github.com/Phaneendra-2006/studentwellbeing)

## License

This prototype was created for the ServiceNow Co-Innovation Day demonstration and is intended as a foundation for future institutional integration.
