# 🚀 RoadCODEX Deployment Guide

This guide covers deploying RoadCODEX (backend + frontend) and the quiz app to production.

## 📊 Deployment Architecture

```
Frontend (React)           → Vercel / Netlify / GitHub Pages
Backend (Node.js/Express)  → Railway / Render / Heroku / AWS
Database (MongoDB)         → MongoDB Atlas (free tier available)
Quiz App                   → Vercel / Netlify (separate)
```

---

## Option 1: **Recommended - Vercel + Railway** (Easiest)

### Backend Deployment (Railway)

1. **Push code to GitHub** (already done ✅)

2. **Create Railway account**: https://railway.app

3. **Connect your repo**:
   - Click "New Project" → "Deploy from GitHub"
   - Select your `RodeCODEX` repo
   - Select the `backend` folder as root directory

4. **Set Environment Variables** in Railway:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/userdata
   PORT=5001
   NODE_ENV=production
   ```

5. **Deploy automatically** (Railway redeploys on every push)

6. **Get your backend URL** from Railway dashboard (e.g., `https://rodcodex-backend.railway.app`)

### Frontend Deployment (Vercel)

1. **Create Vercel account**: https://vercel.com

2. **Deploy from GitHub**:
   - Click "New Project"
   - Select your `RodeCODEX` repo
   - Set "Root Directory" to `roadcodex_converted/roadcodex_converted/frontend`

3. **Add Environment Variable**:
   ```
   REACT_APP_BACKEND_URL=https://rodcodex-backend.railway.app
   ```

4. **Deploy** (automatic on every push)

5. **Get your frontend URL** (e.g., `https://rodcodex.vercel.app`)

### Update Frontend to Use Production Backend

Edit `frontend/src/App.jsx` or create an API config file:

```javascript
// src/api/config.js
const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5001';

export default API_BASE_URL;
```

Then use it in API calls:
```javascript
import API_BASE_URL from './api/config';

fetch(`${API_BASE_URL}/api/auth/login`, { ... })
```

### Quiz App Deployment (Vercel)

1. Push quiz app to GitHub
2. Create new Vercel project from `driving-rules-exam-main` repo
3. Vercel auto-detects Vite app and deploys
4. Get quiz URL (e.g., `https://driving-quiz.vercel.app`)

### Update Quiz URL in Production

Update `App.jsx` to use production quiz URL:

```javascript
// In App.jsx quiz modal
const quizUrl = process.env.REACT_APP_QUIZ_URL || 'http://localhost:5173';

<iframe 
  src={quizUrl}
  title="Indian Driving Rules Quiz"
/>
```

---

## Option 2: **All-in-One Server** (Render.com)

Good if you want everything on one server.

### 1. Prepare Backend for Production

Create `.env.production`:
```env
MONGO_URI=mongodb+srv://your-credentials@cluster.mongodb.net/userdata
PORT=5001
NODE_ENV=production
```

### 2. Update Backend to Serve Frontend

In `backend/server.js`, add at the end:

```javascript
// Serve production build of frontend
const path = require('path');
app.use(express.static(path.join(__dirname, '../frontend/build')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/build/index.html'));
});
```

### 3. Build Frontend First

```bash
cd frontend
npm run build
```

### 4. Deploy to Render

1. Go to https://render.com
2. Click "New +" → "Web Service"
3. Connect your GitHub repo
4. Set build command:
   ```bash
   cd frontend && npm install && npm run build && cd ../backend && npm install
   ```
5. Set start command:
   ```bash
   cd backend && node server.js
   ```
6. Add environment variables
7. Deploy

Your app will be at a URL like `https://roadcodex.onrender.com`

---

## Option 3: **AWS (More Control)**

### Using Elastic Beanstalk + S3 + CloudFront

1. **Backend** → AWS Elastic Beanstalk
2. **Frontend** → AWS S3 + CloudFront
3. **Database** → MongoDB Atlas or AWS DocumentDB

[See AWS deployment docs: https://docs.aws.amazon.com/elasticbeanstalk/]

---

## Option 4: **Traditional VPS** (DigitalOcean, Linode, Vultr)

1. Rent a Linux VPS (~$5/month)
2. Install Node.js, npm, nginx
3. Clone repo
4. Use PM2 to keep app running
5. Set up SSL with Let's Encrypt
6. Point domain to server

```bash
# On VPS
git clone https://github.com/dakhila201105/RodeCODEX.git
cd RodeCODEX

# Setup backend
cd backend
npm install
npm run build  # if needed
pm2 start "npm start" --name "rodcodex-backend"

# Setup frontend
cd ../frontend
npm install && npm run build

# Setup nginx reverse proxy
# (guides available online)
```

---

## 📋 Pre-Deployment Checklist

- [ ] All code pushed to GitHub
- [ ] Environment variables configured
- [ ] API calls use `process.env.REACT_APP_BACKEND_URL`
- [ ] Quiz iframe uses production URL
- [ ] MongoDB Atlas account created
- [ ] Domain name registered (optional)
- [ ] SSL certificate ready
- [ ] `.env` files added to `.gitignore`

---

## 🔐 Security Checklist

- [ ] Disable console.log in production
- [ ] Add rate limiting to backend
- [ ] Enable HTTPS/SSL
- [ ] Set CORS properly for production domain
- [ ] Use strong JWT secret
- [ ] Hash passwords (bcrypt - already done ✅)
- [ ] Never commit `.env` files
- [ ] Validate all user inputs

---

## 📊 Cost Estimate (Monthly)

| Service | Cost | Notes |
|---------|------|-------|
| MongoDB Atlas | Free | Free tier sufficient |
| Vercel Frontend | Free | Free tier available |
| Railway Backend | $5+ | Pay-as-you-go |
| Domain | $10-15 | Optional |
| **TOTAL** | **$15-20** | Very affordable |

---

## 🎯 Recommended Setup (for you)

1. **Frontend**: Vercel (free, easy, fast)
2. **Backend**: Railway (simple, affordable, auto-redeploy)
3. **Database**: MongoDB Atlas (free tier)
4. **Quiz**: Vercel (separate project)
5. **Domain**: Route through Vercel

**Why?** Zero DevOps knowledge needed, automatic deployments, free tier options.

---

## ✅ Next Steps

1. Deploy backend to Railway
2. Deploy frontend to Vercel
3. Update environment variables
4. Test at production URL
5. Deploy quiz app similarly

Need help with any specific platform? Let me know!
