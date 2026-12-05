# Fashion Mart

Fashion Mart is a React/Vite storefront with an Express MVC API, MongoDB persistence, JWT user/admin roles, and cash-on-delivery checkout.

## Run locally

1. Install frontend dependencies from the repository root with `npm install`.
2. Copy `backend/.env.example` to `backend/.env` and set MongoDB, a long random `JWT_SECRET`, and admin credentials.
3. From `backend`, run `npm install`, `npm run seed:products`, and `npm run seed:admin`. Product seeding only adds missing sample products; it does not overwrite existing catalog edits.
4. Start the API from `backend` using `npm run dev`.
5. In another terminal, start the storefront from the repository root using `npm run dev`.

The API defaults to `http://localhost:5000/api`, and the storefront defaults to `http://localhost:5173`. Set `VITE_API_URL` in the root environment if the API is hosted elsewhere. Set `CLIENT_URL` to the allowed storefront origin(s), comma-separated.

## API overview

- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/products`, `GET /api/products/:id` (public); `GET /api/products/admin`, `POST /api/products`, `PUT /api/products/:id`, `DELETE /api/products/:id` (admin)
- `POST /api/orders`, `GET /api/orders/mine` (signed-in user; cash on delivery)
- `GET /api/orders`, `PATCH /api/orders/:id`, `DELETE /api/orders/:id` (admin; mark COD paid after delivery; collected orders cannot be deleted)
- `GET /api/health`

New registrations are always users. Create or promote the configured admin only with `npm run seed:admin`; never expose the admin password in the frontend.

## Tests

Run backend unit tests with `npm test` from `backend`, and frontend checks from the repository root with `npm run lint` and `npm run build`.
