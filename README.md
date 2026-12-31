# Digital Buildes — agency website

Next.js + TypeScript + Tailwind. Website, quote form aur admin panel.

## Netlify par zaroori settings
Site configuration → Environment variables:
- ADMIN_PASSWORD  (12+ characters)
- ADMIN_SECRET    (32+ random characters)

Optional variables .env.example mein hain. Variable badalne ke baad dobara deploy karo.

## Leads
- Admin panel: https://aapki-site/admin
- Data Netlify Blobs mein save hota hai, koi alag database nahi chahiye.

## Apne computer par
    npm install
    # .env.local mein ADMIN_PASSWORD, ADMIN_SECRET, LEADS_FILE=.data/leads.json
    npm run dev

## Tests
    npx playwright install chromium   # pehli baar
    npm test
