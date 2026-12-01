# Javelina Hollows — Customer Website

A fresh React + Vite customer-facing hospitality website. This is not the owner dashboard and does not create a backend or database.

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Backend integration status

The project includes API service modules for the endpoint paths supplied in the project brief:
- `GET /api/public/stays`
- `GET /api/public/stays/:id`
- `GET /api/public/stays/:id/availability`
- `GET /api/public/stays/:id/calendar`
- `POST /api/public/stays/:id/quote`
- `GET /api/public/services`
- `GET /api/public/services/:id`
- `GET /api/public/addons`
- `GET /api/public/addons/:id`
- `POST /api/public/enquiries`

**Important:** The backend repository and DTOs were not supplied with this frontend request. Therefore, request/response field mappings and the booking-submission contract are intentionally not guessed. The enquiry form submits a clearly labelled generic enquiry payload only after the backend contract is configured in `src/api/enquiries.api.js`. The booking flow requests a server-side quote and submits a booking enquiry only when a compatible contract is confirmed.

The browser must never contain a private API key. If the backend requires a secret API key, place it behind a same-origin server-side proxy or configure the existing platform's secure public-tenant authentication. Do not set a private key in `VITE_*`.

## Content and photography

The provided business email and phone are configured. The original reference website could not be inspected by the web retrieval tool during generation, and approved property photographs/content were not included. The visual image URLs in the starter are atmospheric desert placeholders, not representations claimed to be actual Javelina Hollows property photos. Replace them with owner-approved photographs before production. No fabricated reviews, rates, or availability are included.

## Before launch

1. Supply the Spring Boot backend repository/OpenAPI spec/controllers/DTOs.
2. Confirm exact API authentication header and tenant isolation mechanism.
3. Confirm quote request/response DTOs and calendar response format.
4. Confirm booking creation endpoint or whether `/api/public/enquiries` accepts a complete stay request.
5. Verify backend email/SMS notification behavior.
6. Add owner-approved photos, business story, policies, verified location and social links.
7. Test the production domain, CORS, HTTPS, direct-route fallback, accessibility and mobile layouts.
