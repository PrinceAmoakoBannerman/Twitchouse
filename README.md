# Twitchouse Africa website

A full website for Twitchouse Africa, built as set out in the proposal:

| Part | Technology | Folder |
|---|---|---|
| Website (what visitors see) | React + Vite | `frontend/` |
| Secure API | Django REST Framework | `backend/website/` |
| Backend & admin dashboard | Python Django + Django Admin | `backend/` |
| Database | PostgreSQL (SQLite for quick local testing) | set in `backend/.env` |

## What's included

**Pages:** Home, About Us, Services, Campus Network, Our Work (with case study pages), Blog (with article pages and categories), Contact, Privacy Notice, and a 404 page. All pages are mobile-first, with a menu that collapses on phones.

**Forms (saved to the database):**
- *Join the Campus Network*: name, email, WhatsApp number, institution (pick from the list or type it), programme & level, interests, social handle, consent.
- *Request a proposal*: name, company, email, phone, country, message, consent.

Both forms have spam protection (a hidden trap field plus a limit of 10 submissions per hour per visitor) and never send personal details back to the browser.

**Admin dashboard** (`/admin`): the team can
- edit headline numbers (20+, 5,000+, 10+), services, institutions;
- add case studies with cover photo, gallery photos, challenge / activity / result;
- write and publish blog posts with categories;
- review student sign-ups and proposal requests, filter and search them, change their status (New → Reviewed → Contacted → Closed) and export them to CSV;
- create staff logins with limited permissions.

**SEO & analytics:** page titles and descriptions on every page, sharing image, `robots.txt`, `sitemap.xml`, and Google Analytics (switched on by adding an ID to `frontend/.env`).

---

## Run it on your computer

You need **Python 3.11+** and **Node.js 18+**. Open the `twitchouse-africa` folder in VS Code (File › Open Folder). VS Code will suggest some extensions; install them.

### 1. Backend (terminal 1)

```bash
cd backend
python -m venv .venv
# macOS / Linux:
source .venv/bin/activate
# Windows (PowerShell):
.venv\Scripts\Activate.ps1

pip install -r requirements.txt
cp .env.example .env          # Windows: copy .env.example .env
python manage.py migrate
python manage.py seed_demo    # loads starter services, numbers and case studies
python manage.py createsuperuser
python manage.py runserver
```

Admin dashboard: http://localhost:8000/admin

### 2. Frontend (terminal 2)

```bash
cd frontend
npm install
npm run dev
```

Website: http://localhost:5173

In VS Code you can also use **Terminal › Run Task › Run website (backend + frontend)** once both have been installed.

### Use PostgreSQL

Create a database, then set it in `backend/.env`:

```
DATABASE_URL=postgres://USER:PASSWORD@localhost:5432/twitchouse
```

and run `python manage.py migrate` again.

---

## Before launch: content to add

These are left as clear placeholders, not invented:

- [ ] Company story and team photos (About page, `frontend/src/pages/Pages.jsx`)
- [ ] The next markets in "Growing across Africa" (`frontend/src/pages/Home.jsx`)
- [ ] Results and photos for each case study (admin › Case studies)
- [ ] Institutions in the network (admin › Institutions)
- [ ] Real social media links (`frontend/src/components/Layout.jsx`)
- [ ] Showreel link (Home hero, "Watch Showreel")
- [ ] Permission to show each client name in "Trusted by" (`frontend/src/content.js`)
- [ ] Replace the hero photo `frontend/public/images/hero_team.jpg` with a real campus photo
- [ ] Have the Privacy Notice text reviewed
- [ ] Put the live domain in `frontend/public/sitemap.xml` and `robots.txt`
- [ ] Delete the starter blog post

## Deploy

**Frontend → Vercel:** import the `frontend` folder as a project (framework: Vite). Add `VITE_API_URL=https://<your-backend-domain>` and, optionally, `VITE_GA_ID`. `vercel.json` already handles page routing.

**Backend → VPS** (e.g. Ubuntu): install Python and PostgreSQL, copy the `backend` folder, create `.env` with `DEBUG=False`, a long random `SECRET_KEY`, `ALLOWED_HOSTS=<backend-domain>`, `DATABASE_URL`, and `CORS_ALLOWED_ORIGINS` / `CSRF_TRUSTED_ORIGINS` set to the website's address. Then:

```bash
pip install -r requirements.txt
python manage.py migrate
python manage.py collectstatic --noinput
gunicorn config.wsgi:application --bind 127.0.0.1:8000
```

Put Nginx in front with HTTPS (Let's Encrypt), and have Nginx serve the `media/` folder at `/media/`. Run `python manage.py check --deploy` and fix anything it lists.

## Where things live

```
backend/
  config/settings.py        settings (reads .env)
  website/models.py         content and form models
  website/admin.py          admin dashboard set-up
  website/serializers.py    form validation & spam protection
  website/views.py, urls.py API under /api/
  website/management/commands/seed_demo.py   starter content
frontend/
  src/pages/                Home, other pages, Work & Blog
  src/components/           header/footer, cards, forms, icons
  src/content.js            contact details + fallback content
  src/styles.css            brand colours, type and layout
  public/images/            logos, hero photo, faceted pattern
```
