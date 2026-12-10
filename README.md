# AUHS Dynamics: website + admin panel (React, Vite, Tailwind, Firebase)

Public website at `/`, blog at `/blog`, admin panel at `/admin`.

## Quick try (no setup)
```bash
npm install
npm run dev
```
Open http://localhost:5173/admin and sign in with **demo@auhs.dev / demo1234**.
Without Firebase keys the app runs in *demo mode*: everything works, but data is stored only in your browser.

## Go live with Firebase (one time, ~10 minutes)
1. **Create a project** at https://console.firebase.google.com (Spark/free plan is enough).
2. **Authentication** → Get started → enable **Email/Password**.
3. **Firestore Database** → Create database (production mode, pick a region near your users).
4. **Project settings → Your apps → Web (`</>`)** → register an app and copy the config.
5. Copy `.env.example` to `.env` and paste the values (`VITE_FIREBASE_*`).
6. **Security rules**: Firestore → Rules → paste the contents of `firestore.rules` → Publish.
   (or: `npm i -g firebase-tools && firebase login && firebase use --add && firebase deploy --only firestore:rules`)
7. **Create the first owner**
   - Authentication → Users → *Add user* (your email + password). Copy its **User UID**.
   - Firestore → *Start collection* `users` → Document ID = that UID, fields:
     `email` (string), `name` (string), `role` (string) = `owner`.
8. `npm run dev`, open `/admin`, sign in, then click **Load starter content** on the dashboard. Edit everything from there.
9. Deploy: `npm run build` and then `firebase deploy --only hosting` (or upload `dist/` to Vercel/Netlify; add an SPA rewrite to `index.html`).
   Add your live domain in Authentication → Settings → Authorized domains.

## What the admin can do
| Area | Owner | Editor |
|---|---|---|
| Site content (hero, founder photo, About, contact details, SEO) | ✅ | ✅ |
| Services, Projects, Skills, Testimonials, Blog (add / edit / delete / reorder / publish) | ✅ | ✅ |
| Inquiries (status, notes, CSV export) | ✅ | ✅ (cannot delete) |
| Team (add editors, change roles, remove) | ✅ | ❌ |
| Activity log (who changed what) | ✅ | ❌ |
| Dashboard (visits, project clicks, latest inquiries) | ✅ | ✅ |

## Notes
- **Images** are compressed in the browser and stored inside Firestore documents, so Firebase Storage (paid plan) is not needed. Keep images reasonable; the limit is ~1 MB per document.
- **Drafts**: sample projects are created as drafts. Nothing is public until you tick *Published*.
- **Testimonials**: only add real feedback with the client's permission.
- Removing a team member revokes admin access immediately; their Authentication account can also be deleted in the Firebase console.
- Edit default texts/icons in `src/data.js`; hero look is in `src/hero.css`.
- Rules in `firestore.rules`: visitors can only read published content, submit well-formed inquiries and increment anonymous counters; everything else needs a signed-in team member.
