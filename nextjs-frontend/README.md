This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

## Contact form submissions

The contact, report and claim forms post JSON to `/api/send/message`.
The production PM2 configuration defaults `CONTACT_MESSAGE_SERVICE_URL` to
`https://contact.reactedge.net/service/send/message`. For local development, copy
the setting from `.env.example` or point it at a mock. Use HTTPS directly
because the proxy rejects redirects. Without a configured URL, submissions
return HTTP 503. Set `NEXT_PUBLIC_CLOUDFLARE_KEY` before building.

The proxy accepts up to 32 KiB of JSON and resolves listing IDs and names
from the catalogue for reports and claims. Upstream HTTP 200 or 204 returns
204 to the widget. Run `pnpm build && node --test tests/reactedge.test.mjs`
to exercise the proxy with a local mock.

For a widget hosted on a different origin, set its `data.endpoint` to the
absolute Next.js endpoint URL and set `NEXT_PUBLIC_CONTACT_MESSAGE_ALLOWED_ORIGIN` in
Next.js to the exact page origin, such as `https://www.example.com`. This
enables the JSON POST and its OPTIONS preflight for that origin.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
