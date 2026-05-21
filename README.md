## 👨‍💻 Developer
**M Ahmad** — FA23-BCS-207
COMSATS University Islamabad, Vehari Campus
Course: CSC337 Advanced Web Technologies

# ⚡ AdFlow Pro
A moderated classified ads marketplace where clients post paid listings, moderators review content, admins verify payments, and approved ads go live publicly.

---

## 👥 Test Logins

| Role | Email | Password |
|---|---|---|
| Admin | admin@adflow.com | password123 |
| Moderator | mod@adflow.com | password123 |
| Client | client@adflow.com | password123 |
| Public | No login needed | Browse only |

---

## ⚙️ How To Run

**Requirements:** Node.js, MongoDB running locally

```bash
# Terminal 1 — Backend
cd server
npm install
node seedData.js
node createAdmin.js
npm run dev

# Terminal 2 — Frontend
cd client
npm install
npm start
```

Create `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/adflow_pro
JWT_SECRET=adflow_secret_key_2024
JWT_EXPIRES_IN=7d
```

---

## 🔄 Ad Workflow
Post Ad → Moderator Reviews → Select Package
→ Submit Payment → Admin Verifies → Ad Goes LIVE

---

## 🛠️ Tech Stack
React • Node.js • Express • MongoDB • JWT • express-validator • node-cron

---

## 📸 Screenshots

### Login
![Login](screenshots/login.PNG)

### Register
![Register](screenshots/register.PNG)

### Client Dashboard
![Client Dashboard](screenshots/clientdashboard.PNG)

### Create Ad
![Create Ad](screenshots/createad.PNG)

### Browse Ads
![Browse Ads](screenshots/browseads.PNG)

### Moderator Dashboard
![Moderator](screenshots/moderatordashboard.PNG)

### Admin Dashboard
![Admin](screenshots/admindashboard.PNG)

---

