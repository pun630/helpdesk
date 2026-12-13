# HelpDesk — IT Support Tickets

A full-stack ticket workflow for users and support staff. Users open requests, add replies, search and filter their own tickets. Staff can view the queue, assign work, update priority and status, and see queue totals.

This preview has been updated to match the current HelpDesk workspace. Ticket names and counts shown in the image are sample content; the app displays live data for the signed-in user.

![Current HelpDesk ticket queue interface](demo/preview.svg)

## Run locally with Docker

1. Install and start Docker Desktop.
2. Clone this repository and enter its folder:

   ```bash
   git clone https://github.com/pun630/helpdesk.git
   cd helpdesk
   ```

3. Start the web app, API, and database:

   ```bash
   docker compose up --build
   ```

4. Open [http://localhost:3000](http://localhost:3000).
5. In another Terminal window, enter the project folder and create a support staff account:

   ```bash
   cd helpdesk
   docker compose exec api python manage.py createsuperuser
   ```

6. Create a requester account in the app and send a sample request. Sign out, then sign in with the staff account to review and update the request.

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
