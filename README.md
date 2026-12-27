# DigitalBuilder agency website

A responsive, static agency website with a four-step project inquiry form. It is designed for Netlify hosting and uses Netlify Forms to collect structured enquiries.

## Deploy to Netlify

1. Create or open the GitHub repository `Muhammad041008/Digital-builder`.
2. Upload the contents of this folder to the repository root (not the enclosing folder).
3. Commit and push to the `main` branch.
4. In Netlify, choose **Add new site → Import an existing project**, connect GitHub, and select `Digital-builder`.
5. Build settings: leave the build command empty; publish directory is `.`.
6. Deploy. Netlify detects the form named `digitalbuilder-inquiry` after the first successful deploy. Submit one test enquiry to confirm it appears under **Forms → Submissions** in Netlify.
7. Turn on email notifications in **Site configuration → Notifications → Form submission notifications**.

## Lead collection

The form collects contact details, business name, industry, location, website, selected services, service-specific details, project requirements, budget, timeline, referral source, preferred contact method and consent. Netlify Forms stores submissions and lets you export them as CSV.

## Important limitations

- Netlify Forms submissions are managed in the Netlify dashboard. This starter does not include a separate password-protected CRM/admin portal.
- For a custom CRM with staff accounts, lead assignment, internal notes and status tracking, connect a database such as Supabase or MongoDB and add server-side authentication. Do not put database service-role secrets in browser code.
- Add your verified business email, phone/WhatsApp link, legal privacy policy and real case-study links before launch.
- Do not publish invented client counts, ratings, testimonials or performance results.
