# Inflection, fertility-focused app that provide course for patients.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Features

- Course list: provide a list of courses with filters & search.
- Course details: provide detailed explanation about a course.
- Responsive across devices: designed to provide an optimal viewing and interaction experience across a wide range.of devices, from desktop computers to mobile phones.
- Interactive design: provide interactive design and feedback for better UX.

## Technical Specification

- [Next.js](https://nextjs.org) 15.1.6 App Router
- [React](https://react.dev) 19.0.0
- [TailwindCSS](https://tailwindcss.com) 4.0.0
- [nuqs](https://nuqs.47ng.com/) 2.3.1

## Project Structure

- `src/app`: routing-related files.
- `src/assets`: store assets (icons & images).
- `src/components`: reusable components like button, nav-item, cards, etc.
- `src/data`: store data such as courses, experts, lessons, reads, and topics.
- `src/hooks`: hooks like use-debounce.
- `src/lib`: store library-related file like cn for tidy-up className, and helpers.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
