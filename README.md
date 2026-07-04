# Haven — Full-Stack Real Estate Platform

React + Vite + Tailwind frontend, Node/Express + MongoDB backend.

## Features

- **Listings**: search & filter by location, price, type, beds/baths, amenities, geo-radius
- **Property detail**: image gallery, fee-transparency breakdown, reviews, agent contact
- **Auth**: JWT-based, roles for `user`, `agent`, `admin`
- **Agent dashboard**: create/edit/delete listings, manage incoming inquiries, view stats
- **Favorites**: save/unsave listings
- **Inquiries**: buyers message agents (general, viewing request, offer, callback)
- **Reviews**: one review per user per property, auto-recalculated property rating

## Project structure

```
realestate/
├── backend/     Express API (MongoDB via Mongoose)
└── frontend/    React + Vite + Tailwind SPA
```

## Backend setup

```bash
cd backend
cp .env.example .env    # fill in MONGO_URI and JWT_SECRET
npm install
npm run seed             # optional: populate sample data
npm run dev               # starts on http://localhost:5000
```

Seeded demo accounts (after `npm run seed`):
| Role  | Email                  | Password    |
|-------|-------------------------|-------------|
| Admin | admin@realestate.com    | password123 |
| Agent | sarah@realestate.com    | password123 |
| Agent | james@realestate.com    | password123 |
| Buyer | alex@example.com        | password123 |

## Frontend setup

```bash
cd frontend
npm install
npm run dev               # starts on http://localhost:5173, proxies /api to :5000
```

## Key API routes

- `POST /api/auth/register` / `POST /api/auth/login`
- `GET /api/properties?q=&city=&listingType=&minPrice=&maxPrice=&minBedrooms=&lat=&lng=&radiusKm=`
- `GET /api/properties/:idOrSlug`
- `POST /api/properties` (agent/admin)
- `POST /api/properties/:id/favorite`
- `POST /api/inquiries`
- `POST /api/properties/:propertyId/reviews`

## Notes

- Image URLs are stored as plain strings in this scaffold (paste any hosted image URL, e.g. from Unsplash). Cloudinary is wired into `package.json` if you want to add real upload support.
- Geo search uses MongoDB's `2dsphere` index — coordinates are stored as `[longitude, latitude]`.
- Rate limiting, `helmet`, and Mongo sanitization are enabled by default in `app.js`.
