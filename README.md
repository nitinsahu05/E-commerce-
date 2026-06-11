# MERN E-Commerce App

Full-stack e-commerce application built with MongoDB, Express, React, and Node.js.

## Tech Stack

- **Frontend:** React + Vite, Redux Toolkit, Tailwind CSS, shadcn/ui
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **Payments:** Razorpay
- **Image Upload:** Cloudinary

---

## Local Development

### 1. Clone the repo

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

### 2. Setup Server

```bash
cd server
npm install
```

Create `server/.env`:

```env
MONGODB_URI=your_mongodb_uri
PORT=5000
CLIENT_URL=http://localhost:5173
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

```bash
npm run dev
```

### 3. Setup Client

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000
```

```bash
npm run dev
```

---

## Deployment

### Backend → Render

1. Go to [render.com](https://render.com) → New → Web Service
2. Connect your GitHub repo
3. Set:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Add Environment Variables (same as `.env`)
5. Copy the Render URL (e.g. `https://your-app.onrender.com`)

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repo
3. Set:
   - **Root Directory:** `client`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add Environment Variable:
   - `VITE_API_URL` = your Render backend URL
5. Deploy!

### Update CORS on Server

After deploying frontend, update `CLIENT_URL` env variable on Render with your Vercel URL.
