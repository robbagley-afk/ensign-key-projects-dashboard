# Key Projects - Career Services (v1.0)

An executive dashboard for tracking and updating progress, maintaining situational awareness, and prioritizing key strategic initiatives for Ensign College Career Services and AI Teams.

## Strategic Alignment & Framework

- **Ensign College Mission**: *"Develop Capable and Trusted Disciples of Jesus Christ who are dedicated to strengthening Church, family, and community."*
- **Career Success Strategy**: *"Enable Career Success to help disciples become self-reliant with capability to serve and bless others in home, church, and community; and to stay on the covenant path."*
- **Eisenhower Matrix Prioritization**:
  - **Q1: Urgent & Important (Do First)**: Immediate critical path, blocker resolution, and high-impact deadlines.
  - **Q2: Important, Not Urgent (Strategic Mission Focus)**: Core student capability development, curriculum, mentoring network, and deep institutional foundations.
  - **Q3: Urgent, Not Important (Delegate & Automate)**: Repetitive bug tracking, operational triage, and automated pipelines.
  - **Q4: Not Urgent, Not Important (Triage & Deprioritize)**: Low-yield backlogs and legacy decommissioning.

## Features

- **2x2 Eisenhower Interactive Matrix**: Drag or re-assign projects across quadrants, view counts and urgent flags at a glance.
- **Detailed List & Table View**: Filter by Mission Pillar (Capable, Trusted, Strengthening Community) and Status (Active, Completed, Planned, On Hold).
- **Add / Edit Project Modal**: Update completion percentages, next milestones, lead owner, and target dates with persistent local browser state (`localStorage`).
- **Telemetry & Health**: Built-in Vercel Web Analytics and Speed Insights.
- **Design System Compliance**: Styled according to `cis-ui-ux-principles` (Montserrat & Inter typography, Ensign Deep Navy `#0A192F`, Forest Green `#004731`, WCAG AA accessibility, 56px touch targets).

## Deployment

Hosted on Vercel: [https://ensign-key-projects-dashboard.vercel.app](https://ensign-key-projects-dashboard.vercel.app)

## Assignment views

Cards show Manager, optional Team Leader, Task Owner, and Assisting in that order. Existing project data keeps its stored Owner as Manager and Delegated Lead as Task Owner. Review older assignments against the current roster as needed. The fields use the existing `owner` and `delegatedLead` / `delegatedOwner` storage keys so older clients can still read them. The new optional field uses `teamLeader`.

Choose a **Person** and **Assignment role** to filter the shared board. **Manager & direct reports** includes cards managed by that person and cards with one of their direct reports assigned in any role. The other roles match the selected person's recorded assignment. These board filters are available to anyone with existing dashboard access.

On the Studio host, set `KEY_PROJECTS_REPORTING_FILE` to an owner-readable JSON file outside the repository containing verified direct reporting lines, as an array of objects with `manager` and `report` names matching the work roster. Keep the file private to the service account. When the file is unavailable or invalid, Manager views use explicit Manager assignments and the board flags that direct-report coverage is unavailable. The authenticated projects API also accepts `user` and `role` query parameters. Role values are `all`, `manager`, `teamLeader`, `taskOwner`, and `assisting`.
