# Ayush Singh's — Portfolio

Personal portfolio site. Product Engineer.

## Stack

- **Frontend:** React (Vite), Tailwind CSS, Framer Motion, Lucide Icons — `client/`
- **Backend (local dev):** Node.js/Express contact API — `server/`
- **Production contact form:** Netlify Function (`client/netlify/functions/contact.js`)

## Local Development

### Frontend
```bash
cd client
npm install
cp .env.example .env
npm run dev
```

### Backend (contact form API, local only)
```bash
cd server
npm install
cp .env.example .env   # fill in SMTP credentials
npm run dev
```

## Deployment (Netlify)

- **Base directory:** `client`
- **Build command:** `npm run build`
- **Publish directory:** `client/dist`
- **Functions directory:** `client/netlify/functions` (auto-detected via `netlify.toml`)

Set these environment variables in Netlify Site Settings:
```
SMTP_SERVICE=gmail
SMTP_USER=your-gmail@gmail.com
SMTP_PASS=your-app-password
CONTACT_RECEIVER=your-gmail@gmail.com
```

In production, the contact form calls the bundled Netlify Function (`/.netlify/functions/contact`) instead of the local Express server.
