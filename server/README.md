# Velocity Supplies — Backend API

Backend for the Velocity Supplies website. Handles the **Contact Form** and the **Procurement Portal (RFQ)** submissions: saves them to MongoDB and sends an email notification for each new submission.

## Stack
- Node.js + Express
- MongoDB (via Mongoose) — use MongoDB Atlas free tier
- Nodemailer (email notifications)

## 1. Install dependencies

```bash
npm install
```

## 2. Set up environment variables

Copy the example file and fill in your real values:

```bash
cp .env.example .env
```

Then edit `.env`:

- **MONGO_URI** — Get this from MongoDB Atlas → Connect → Drivers (Node.js driver).
- **ADMIN_API_KEY** — Any long random string you make up yourself. This protects the admin endpoints that list all contact tickets / RFQs.
- **SMTP_USER / SMTP_PASS** — If using Gmail: enable 2-Step Verification on the account, then create an "App Password" at https://myaccount.google.com/apppasswords. Use that App Password here (not your normal Gmail password).
- **CLIENT_ORIGINS** — Comma-separated list of frontend URLs allowed to call this API (e.g. `http://localhost:5173,https://www.velocitysupplies.pk`).

## 3. Run locally

```bash
npm run dev
```

Server starts on `http://localhost:5000` (or whatever `PORT` you set).

Test it's alive:
```bash
curl http://localhost:5000/api/health
```

## API Endpoints

| Route | Method | Access | Purpose |
|---|---|---|---|
| `/api/health` | GET | Public | Health check |
| `/api/contact` | POST | Public | Submit a new contact ticket |
| `/api/contact` | GET | Admin | List all contact tickets |
| `/api/contact/:id/status` | PATCH | Admin | Update a ticket's status |
| `/api/rfq` | POST | Public | Submit a new RFQ |
| `/api/rfq` | GET | Admin | List all RFQs |
| `/api/rfq/:id/status` | PATCH | Admin | Update an RFQ's status |

Admin routes require this header:
```
x-admin-key: <your ADMIN_API_KEY>
```

Example (view all RFQs):
```bash
curl http://localhost:5000/api/rfq -H "x-admin-key: your_secret_key_here"
```

## Deploying

Any Node.js host works (Render, Railway, Cloud Run, etc). General steps:

1. Push this folder to a GitHub repo (or connect directly if your host supports it).
2. Set the same environment variables from `.env.example` in your host's dashboard/secrets panel — **never commit your real `.env` file**.
3. Set the start command to `npm start`.
4. Once deployed, copy the live URL and put it in your **frontend's** `VITE_API_BASE_URL` environment variable so the website talks to this backend instead of `localhost`.
5. Update `CLIENT_ORIGINS` to include your deployed frontend's real domain (otherwise CORS will block it).

## Notes

- If `MONGO_URI` isn't set, the server refuses to start (with a clear error) instead of running broken.
- If SMTP variables aren't set, email notifications are silently skipped — form submissions still save to the database normally.
- Rate limiting is applied to both POST routes (20 contact submissions / 20 RFQs per 15 minutes per IP) as basic abuse protection.
