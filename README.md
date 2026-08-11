# 🏠 Airbnb Clone - MERN Stack - Niraj-dev-Hub

> A platform to discover and search for hotels, beautiful rooms, houses & unique stays. Built with MERN Stack.

---

<img width="1920" height="1080" alt="Screenshot from 2026-06-17 18-42-33" src="https://github.com/user-attachments/assets/666c952b-c13d-494c-a2ac-58a3ac1485cf" />


---

## 🚧 Project Status
**🟡 Work in Progress** — Actively under development. Some features are still being built.

---

## ✨ Features

- 🔍 Search properties by location
- 🏨 Browse hotels, rooms, houses
- 📸 View property images & details
- 🔐 User Auth (JWT)
- ❤️ Wishlist *(Coming soon)*
- 📅 Booking System *(Coming soon)*

---

## 🛠️ Tech Stack

- **Frontend:** React.js, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT

---

## Deployment

This project is an Express server using EJS templates and requires a Node host (Render, Heroku, Railway, DigitalOcean). Vercel requires refactoring to serverless functions.

Quick deployment checklist:

- Add environment variables in your host dashboard: `ATLAS_URI`, `LOCAL_MONGO` (optional), `SESSION_SECRET`, Cloudinary keys (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`).
- The app uses `npm start` (added to `package.json`) and honors `process.env.PORT`.
- A `Procfile` is included for Heroku/Render: `web: node app.js`.

To deploy to Render/Heroku:

1. Push repo to GitHub.
2. Create a new Web Service on Render or an App on Heroku and link the repo.
3. Set environment variables in the service settings.
4. Deploy — the platform will run `npm start`.


