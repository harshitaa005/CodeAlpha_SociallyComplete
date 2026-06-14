# ✦ Socially — Social Media App

A full-stack social media platform with dark navy + indigo theme, built as part of the CodeAlpha Internship.

## 🚀 Tech Stack
- **Backend**: Node.js + Express.js
- **Database**: MongoDB + Mongoose
- **Auth**: Session-based (express-session + bcrypt)
- **Frontend**: HTML, CSS, Vanilla JavaScript

## 📁 Pages
| Page | Route |
|------|-------|
| Landing | `/` |
| Sign Up | `/signup` |
| Login | `/login` |
| Home Feed | `/home` |
| Profile | `/profile/:username` |

## ✨ Features
- **Auth**: Signup, login, logout (session-based)
- **Feed**: For You / Following / Explore tabs
- **Posts**: Create posts with hashtag support
- **Likes**: Toggle like/unlike on any post
- **Comments**: Add comments on posts
- **Follow System**: Follow/unfollow users
- **Profiles**: View profiles with posts, follower/following lists
- **Edit Bio**: Edit your own bio from profile page
- **Search**: Search users by name/username
- **Suggestions**: "People to follow" panel
- **Trending**: Hashtag pills for quick filtering

## 🎨 Design
- Dark navy (`#0d1117`) + indigo/purple accent (`#6366f1`)
- Syne (display) + Inter (body) typography
- Glassmorphism sidebar, sticky headers

## ⚡ How to Run Locally

### Step 1 — Download & Extract
Download the ZIP file and extract it on your computer.

### Step 2 — Install Node.js & MongoDB
Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or above)
- [MongoDB](https://www.mongodb.com/try/download/community) (Community Edition)

### Step 3 — Install Dependencies
Open terminal inside the extracted project folder and run:
```bash
npm install
```

### Step 4 — Start MongoDB
Make sure MongoDB is running on your machine:
```bash
mongod
```

### Step 5 — Seed Demo Data (Optional)
To load sample users, posts, and relationships:
```bash
node seed.js
```
**Demo Login Credentials:**
- Email: `aanya@example.com`
- Password: `test1234`

### Step 6 — Start the App
```bash
node server.js
```
Then open your browser and go to:
```
http://localhost:3000
```

---
Made with ❤️ by Harshita | CodeAlpha Internship
