# HelpDesk — IT Support Tickets

A full-stack ticket workflow for users and support staff. Users open requests, add replies, search and filter their own tickets. Staff can view the queue, assign work, update priority and status, and see queue totals.

This illustrative UI preview shows the layout; it is not a screenshot of a running instance.

![HelpDesk interface preview](demo/preview.svg)

## Run locally with Docker

1. Install and start Docker Desktop.
2. In Terminal, open this folder and run `docker compose up --build`.
3. Open [http://localhost:3000](http://localhost:3000). The API is at [http://localhost:8000/api/tickets/](http://localhost:8000/api/tickets/).
4. Create a support staff account in another Terminal window:

   ```bash
   docker compose exec api python manage.py createsuperuser
   ```

5. Create a user account in the app, then sign in with the staff account to see the queue dashboard and staff controls.

Stop with `Control+C`; `docker compose down -v` also deletes the local database volume.

## Main API routes

| Method | Route | Purpose |
|---|---|---|
| POST | `/api/auth/register/` | Create a requester account |
| POST | `/api/auth/login/` | Get a token |
| GET/POST | `/api/tickets/` | List allowed tickets / open a ticket |
| GET/PATCH | `/api/tickets/{id}/` | Read ticket / staff updates |
| POST | `/api/tickets/{id}/comments/` | Add a reply to the ticket history |
| GET | `/api/tickets/dashboard/` | Staff queue totals |
| GET | `/api/auth/staff/` | Staff list for ticket assignment |

Requesters only see their own tickets. Staff see the full queue. Only staff can update ticket fields; both the requester and staff can add replies to a ticket they can access.

## Run backend tests

```bash
docker compose exec api python manage.py test support
```

Tests cover ticket privacy, staff-only status changes, and saved replies. They are included but were not run while preparing this project.

## Demo capture

See `demo/recording-guide.md` for a short screen walkthrough. Save your recording as `demo/helpdesk-demo.mp4` after you record it.

## Tech used

Next.js + TypeScript · Django REST Framework · PostgreSQL · Docker Compose

## Publish to GitHub

Create an empty GitHub repository named `helpdesk` and run:

```bash
git init
git add .
git commit -m "Build HelpDesk portfolio app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/helpdesk.git
git push -u origin main
```
