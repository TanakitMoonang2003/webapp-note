# Note App Backend (Next.js)

## Setup

Create `.env.local` in `backend/`:

```
MONGODB_URI=mongodb://localhost:25555
MONGODB_DB=note_app
JWT_SECRET=replace_me
JWT_EXPIRES=7d
```

Install deps and run:

```
cd backend
npm install
npm run dev
```

APIs on `http://localhost:4000`:
- GET /api/health
- POST /api/auth/register
- POST /api/auth/login
- GET /api/notes
- POST /api/notes
- PUT /api/notes/:id
- DELETE /api/notes/:id


