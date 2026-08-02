# BlogIt

A full-stack blogging platform where users can write, publish, and engage with rich-text articles — built on Next.js 15's App Router.

## Features

- 🔐 **Authentication** — sign up/sign in via Clerk
- ✍️ **Rich text editor** — write articles with a full WYSIWYG editor (React Quill), organized by category
- 🖼️ **Image uploads** — featured images hosted via Cloudinary
- 💬 **Comments** — readers can comment on articles
- ❤️ **Likes** — one like per user per article, enforced at the database level
- 🎨 **Dark/light theme** support

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router, Turbopack), React 19 |
| Language | TypeScript |
| Auth | Clerk |
| Database | PostgreSQL + Prisma ORM |
| Styling | Tailwind CSS + shadcn/ui (Radix primitives) |
| Image hosting | Cloudinary |
| Validation | Zod |

## Data Model

- **User** — linked to Clerk identity, has many Articles, Comments, and Likes
- **Article** — title, rich-text content, category, featured image, author
- **Comment** — body, linked to an Article and an author
- **Like** — linked to a User and an Article, unique per user/article pair

## Getting Started

1. Clone the repo and install dependencies:
   ```bash
   git clone https://github.com/Swornadt/BlogIt.git
   cd BlogIt
   npm install
   ```

2. Set up your environment variables in a `.env` file:
   ```
   DATABASE_URL=your_postgresql_connection_string
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key
   CLOUDINARY_URL=your_cloudinary_url
   ```

3. Push the Prisma schema to your database:
   ```bash
   npx prisma db push
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Roadmap

- [ ] Deploy a live demo
- [ ] Add search/filtering by category
