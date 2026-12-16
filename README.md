# Mahi Mehendi

Mahi Mehendi is the website for a mehendi artist in Ahmedabad, Gujarat. Visitors can browse designs by occasion, review services, and send booking enquiries. The admin dashboard manages gallery photos and includes a PDF certificate generator.

**Production** [mahi-mehendi.vercel.app](https://mahi-mehendi.vercel.app/)

## Project overview

- **Frontend** uses Next.js App Router, React, TypeScript, Tailwind CSS, and Framer Motion. Routes live under `src/app/`. Shared navigation, cards, and photo components live under `src/components/`.
- **Gallery** fetches `GET /api/images`. MongoDB stores each photo's URL, category, price, and Cloudinary public ID when available. Cloudinary stores and delivers the image files. The public gallery starts with the Bridal filter.
- **Image delivery** uses `CloudinaryImage.tsx`. Photo cards lazy-load one fixed-width 480px WebP thumbnail per photo across device sizes. The homepage preloads its first hero photo, and the gallery loads the stored image when a visitor opens it. Vercel's image optimizer is bypassed for these photos.
- **Contact** posts to `/api/contact`, stores enquiries in MongoDB, and sends a Telegram notification when configured.
- **Admin** uses `/api/admin-auth` for its cookie-based login flow and calls the upload and image routes to manage photos. The certificate tool generates PDFs with `pdf-lib` through `/api/generate-certificate`.
- **Deployment** runs on Vercel. Pushes to the GitHub `main` branch trigger production deployments.

## Directory structure

```text
mahi_mehendi/
├── public/
│   ├── credentials/                 PDF asset
│   ├── demophotos/                   Bundled example photos
│   └── ...                           Static images and icons
├── src/
│   ├── app/
│   │   ├── page.tsx                  Homepage
│   │   ├── layout.tsx                Shared layout and site metadata
│   │   ├── globals.css               Global styles
│   │   ├── about/                    Artist profile
│   │   ├── services/                 Mehendi services
│   │   ├── gallery/                  Filterable public photo gallery
│   │   ├── contact/                  Contact form and booking links
│   │   ├── admin/
│   │   │   ├── page.tsx              Gallery management dashboard
│   │   │   └── certificategeneration/ Certificate form
│   │   └── api/
│   │       ├── admin-auth/           Login, session check, and logout
│   │       ├── images/               List gallery photos
│   │       │   └── [id]/             Read, update, or delete one photo
│   │       ├── upload/               Upload an image and save its metadata
│   │       ├── contact/              Save and notify about enquiries
│   │       ├── generate-certificate/ Build a PDF certificate
│   │       └── certificates/         List records and delete by ID
│   ├── components/                   Shared UI and image delivery
│   ├── lib/                          MongoDB connection and Telegram helper
│   └── models/                       Mongoose models for photos, contacts, and certificates
├── next.config.ts                    Next.js configuration
└── package.json                      Dependencies and npm scripts
```

## Local development

Use Node.js 20.9 or newer and npm. Create `.env.local` in the project root with the settings relevant to the feature you are working on. Use development credentials, especially when testing uploads, deletes, or Telegram notifications.

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string. The server uses the `mahi_mehendi` database. |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name. |
| `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Server-side Cloudinary credentials for uploads and deletes. |
| `ADMIN_PASSWORD`, `ADMIN_COOKIE_SALT` | Server-side admin login and session settings. |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Optional Telegram enquiry notifications. |
| `ADMIN_URL` | Optional admin link used in Telegram notifications. |

Keep secret values in `.env.local` or Vercel environment variables.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run build` before pushing. To check the gallery, open `/gallery`, verify that Bridal thumbnails appear, and click **View** to load a full-size photo.
