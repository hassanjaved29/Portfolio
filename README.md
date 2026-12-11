# Hassan Javed Abbasi - Portfolio

Built with Next.js, Framer Motion and plain CSS.

## Run it on your computer

    npm install
    npm run dev

Open http://localhost:3000

## Where to change things

| What                          | File                      |
| ----------------------------- | ------------------------- |
| Text, services, projects      | `data/content.js`         |
| Colors and fonts              | top of `app/globals.css`  |
| Contact form email sending    | `app/api/contact/route.js`|
| Page title and SEO            | `app/layout.js`           |

## Images

- Your profile photo: put `profile-picture.png` in the `public` folder. Until it exists, the site shows your initials.
- Service icons and project pictures are drawn in code (`components/ServiceIcon.js` and `components/ProjectArt.js`), so they need no files.
- To show a real screenshot on a project instead, add the image to `public` and add `image: "/your-file.jpg"` to that project in `data/content.js`.

## Contact form setup (Resend, free)

1. Make an account at https://resend.com and create an API key.
2. On Vercel: Project > Settings > Environment Variables, add:
   - `RESEND_API_KEY` = your key
   - `CONTACT_TO_EMAIL` = hassan.javed2003@gmail.com
3. Redeploy. Without a verified domain, Resend only delivers to the email you signed up with, so sign up with the same Gmail.

For local testing, copy `.env.example` to `.env.local` and fill it in.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. On https://vercel.com click Add New > Project and import the repository.
3. Add the two environment variables above, then click Deploy.
4. In Project > Settings > Domains, add `hassanjaved.me` and update the DNS records Vercel shows you.
