# Social Media App — Flux

A social feed application built with React, TypeScript and Vite on top of a REST API. Users sign up, sign in, publish text and image posts, comment, like and share, follow other users, and manage their profile.

**Live demo:** https://social-media-app-fawn-ten.vercel.app

## Highlights
- Sign up and sign in against a REST API, with the token kept in the browser and protected routes sending signed-out visitors to the login page
- Feed of the latest posts, with the author, time, text and image
- Create a post with text, an image, or both
- Edit and delete your own posts
- Like, share and comment on posts, and delete your own comments
- Profile page with your own posts, profile photo upload, follow and unfollow, and password change
- Server state handled with TanStack Query, with loading, error and retry states on every request
- Forms validated with React Hook Form and Zod
- Dark and light theme, an offline banner, and a 404 page

## Built With
- React 19 and TypeScript
- Vite
- Tailwind CSS
- React Router
- TanStack Query and axios
- React Hook Form and Zod
- react-hot-toast and react-icons

## Run Locally
Install the dependencies and start the dev server:

```bash
npm install
npm run dev
```

The app talks to a hosted REST API, so it needs an internet connection.

## Project Structure
- `src/Pages/` — Home, Profile, Login, Register, PostDetails, NotFound and ErrorFound
- `src/Components/` — posts, comments, follow button, profile photo, password change and the protected route wrappers
- `src/Context/` — auth context and token handling
- `src/Types/` and `src/schemas/` — TypeScript types and Zod schemas

> The app runs against a public training API shared with other learners, so the feed shows their posts as well as your own.

Created by **Omar Mustafa**.
