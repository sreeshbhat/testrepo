# InsightFusion AI

Full-stack document analysis app with a Vite frontend, Express API, MongoDB persistence, and a Vercel-compatible deployment layout.

## Project structure

```text
.
|-- api/
|   `-- index.js            # Vercel serverless function entry
|-- backend/
|   |-- app.js              # Express app setup
|   |-- db.js               # Shared MongoDB connection
|   |-- auth-*.js           # Auth routes, controller, service
|   |-- analysis-*.js       # Analysis routes and controller
|   |-- analyzers.js        # File-type specific analyzers
|   |-- middleware.js       # JWT + multer middleware
|   `-- models.js           # Mongoose models
|-- frontend/
|   |-- src/
|   `-- package.json
|-- package.json            # npm workspaces root
`-- vercel.json             # Vercel build + rewrite config
```

## Local development

Install dependencies once from the repo root:

```powershell
cd "<repo-root>"
npm.cmd install
```

Run the backend:

```powershell
npm.cmd run start:backend
```

Run the frontend in a second terminal:

```powershell
npm.cmd run dev:frontend
```

The Vite dev server proxies `/api` requests to `http://localhost:5000`, so the frontend and production deployment use the same API path shape.

## Environment

Backend reads `backend/.env`.

Required:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=change-this-secret
PORT=5000
FRONTEND_URL=http://127.0.0.1:5173
```

## Vercel deployment

Import the repository from the repo root. The included `vercel.json` builds the frontend into `frontend/dist` and serves backend requests through `api/index.js`.

Set these environment variables in Vercel:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
FRONTEND_URL=https://<your-vercel-domain>
```

`VITE_API_URL` is optional. By default, the frontend uses same-origin `/api`, which is the preferred Vercel setup.

## Deployment notes

- The backend now uses in-memory uploads, which fits Vercel's ephemeral filesystem model better than writing to `uploads/`.
- Uploaded files are analyzed during the request and only analysis results are stored in MongoDB.
- SPA routes like `/dashboard` and `/history` are handled by the root rewrite in `vercel.json`.
