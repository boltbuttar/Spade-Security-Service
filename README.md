# Spade Security website

Next.js site with a page and enquiry form for each security service, and a separate application form for guards.

```bash
npm install
npm run dev
```

- Contact details, areas and home page text: `src/config/site.ts`
- Services: `src/config/services.ts`
- Email delivery and other settings: copy `.env.example` to `.env.local`

The forms need the email settings to deliver on Vercel, which has no permanent disk for saved records.
