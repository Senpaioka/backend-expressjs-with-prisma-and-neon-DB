# Demo Project — REST API

A RESTful backend API built with **Express.js**, **TypeScript**, **Prisma ORM**, and **PostgreSQL (NeonDB)**. It covers user authentication with email verification, vendor and product management, order processing, and image uploads via both local storage and Cloudinary.

---

## ERD

![ERD](./images/erd.png)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js (ESM) |
| Framework | Express.js v5 |
| Language | TypeScript |
| ORM | Prisma v7 (with `@prisma/adapter-pg`) |
| Database | PostgreSQL via NeonDB |
| Auth | JWT + bcrypt |
| Validation | Zod |
| Image Upload | Multer (local) + Cloudinary |
| Email | Nodemailer |
| Package Manager | pnpm |

---

## Project Structure

```
src/
├── app/
│   ├── auth/          # Registration, login, email verification
│   ├── vendor/        # Vendor CRUD
│   ├── product/       # Product CRUD
│   ├── order/         # Order CRUD + status management
│   └── upload/        # Image upload (Cloudinary) + management
├── config/
│   ├── config.schema.ts   # Zod schema for env validation
│   ├── config.ts          # Validated env exports
│   └── cloudinary.ts      # Cloudinary SDK config
├── lib/
│   └── prisma.ts          # Prisma client singleton (pg adapter)
├── middlewares/
│   ├── globalError.ts     # Global error handler
│   ├── multer.ts          # Multer memory storage config
│   ├── notFound.ts        # 404 handler
│   └── validateSchema.ts  # Zod request body validation middleware
├── routes/
│   └── routes.ts          # Central route aggregator
├── templates/
│   └── verifyEmailTemplate.ts  # HTML email template
├── utils/
│   ├── AppError.ts        # Custom operational error class
│   ├── apiResponse.ts     # API response type
│   ├── catchAsync.ts      # Async error wrapper
│   ├── sendEmail.ts       # Nodemailer helper
│   └── sendResponse.ts    # Standardized JSON response helper
├── app.ts                 # Express app setup
└── server.ts              # HTTP server + DB connection + graceful shutdown
prisma/
├── schema.prisma          # Data models
└── migrations/            # Migration history
generated/
└── prisma/                # Auto-generated Prisma client
```

---

## Data Models

- **User** — email/password auth, role (`USER` / `ADMIN`), email verification fields
- **Vendor** — linked 1-to-1 with a User, has a shop name, owns many Products
- **Product** — belongs to a Vendor, has name, description, price, stock, optional Image
- **Order** — links a User to a Product with quantity, total price, and status (`PENDING` → `PROCESSING` → `SHIPPED` → `DELIVERED` / `CANCELLED`)
- **Image** — stores Cloudinary `imageUrl` and `publicId`, can be attached to Products

---

## API Endpoints

All routes are prefixed with `/api/v1`.

### Auth — `/api/v1/auth`

| Method | Path | Description |
|---|---|---|
| `POST` | `/register` | Register a new user (sends verification email) |
| `POST` | `/login` | Login and receive a JWT cookie |
| `GET` | `/verify-email?token=` | Verify email address via token |

### Vendor — `/api/v1/vendor`

| Method | Path | Description |
|---|---|---|
| `POST` | `/create-vendor` | Create a vendor profile |
| `GET` | `/` | Get all vendors |
| `GET` | `/:id` | Get a single vendor |
| `PATCH` | `/:id` | Update a vendor |
| `DELETE` | `/:id` | Delete a vendor |

### Product — `/api/v1/product`

| Method | Path | Description |
|---|---|---|
| `POST` | `/create` | Create a product |
| `GET` | `/` | Get all products |
| `GET` | `/:id` | Get a single product |
| `PATCH` | `/:id` | Update a product |
| `DELETE` | `/:id` | Delete a product |

### Order — `/api/v1/order`

| Method | Path | Description |
|---|---|---|
| `POST` | `/create` | Place an order |
| `GET` | `/` | Get all orders |
| `GET` | `/:id` | Get a single order |
| `PATCH` | `/:id` | Update order status |
| `DELETE` | `/:id` | Delete an order |

### Upload — `/api/v1/upload`

| Method | Path | Description |
|---|---|---|
| `POST` | `/image` | Upload an image to Cloudinary (multipart `image` field) |
| `GET` | `/` | Get all uploaded images |
| `DELETE` | `/:id` | Delete an image (removes from Cloudinary + DB) |

Uploaded images are also served locally at `/uploads/<filename>`.

---

## Environment Variables

Create a `.env` file in the project root with the following keys:

```env
# Server
PORT=5000
NODE_ENV=DEV          # DEV | PROD | TEST

# Auth
JWT_SECRET=your_jwt_secret

# Database (NeonDB / PostgreSQL)
DATABASE_URL=postgresql://user:password@host/dbname?sslmode=require

# Email (Nodemailer)
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_app_password

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

All variables are validated at startup using Zod. The server will exit with a descriptive error if any required variable is missing or invalid.

---

## Getting Started

### 1. Install dependencies

```bash
pnpm install
```

If prompted to approve builds:

```bash
pnpm approve-builds
```

### 2. Set up environment variables

Copy the example above into a `.env` file and fill in your values.

### 3. Run database migrations

```bash
pnpm dlx prisma migrate dev --name init
```

### 4. Generate the Prisma client

```bash
pnpm dlx prisma generate
```

### 5. Start the development server

```bash
pnpm dev
```

The server starts at `http://localhost:5000` by default.

---

## Scripts

| Script | Command | Description |
|---|---|---|
| `dev` | `tsx watch src/server.ts` | Start dev server with hot reload |
| `build` | `tsc` | Compile TypeScript to `dist/` |
| `start` | `node dist/index.js` | Run the compiled production build |

---

## Key Design Decisions

- **ESM modules** — the project uses `"type": "module"` throughout, with `.js` extensions on all imports.
- **Zod env validation** — environment variables are parsed and validated at startup via a Zod schema, preventing runtime surprises from missing config.
- **Prisma pg adapter** — uses `@prisma/adapter-pg` for a direct PostgreSQL connection, with the client output in `generated/prisma/`.
- **Dual image storage** — images are uploaded to Cloudinary (stored by `publicId` for deletion) and the URL is persisted in the `Image` table. Local static serving via `/uploads` is also configured.
- **Centralized error handling** — a `globalError` middleware catches Zod validation errors and generic errors, returning consistent JSON responses. Stack traces are only included in `DEV` mode.
- **`catchAsync` wrapper** — all async controller functions are wrapped to forward promise rejections to the global error handler without try/catch boilerplate.
- **Graceful shutdown** — the server listens for `SIGINT` and `SIGTERM` signals, disconnects Prisma, and closes the HTTP server cleanly.
