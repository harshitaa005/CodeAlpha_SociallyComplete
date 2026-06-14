# ✦ Socially — Social Media App

A full-stack social media platform with dark navy + indigo theme.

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

## ⚡ Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Start MongoDB
Make sure MongoDB is running locally on port 27017.
```bash
mongod
```

### 3. Seed the database (demo data)
```bash
node seed.js
```
This creates 6 users with posts, comments, likes, and follow relationships.

**Demo credentials:**
- Email: `aanya@example.com`
- Password: `test1234`

### 4. Start the server
```bash
node server.js
```
Open: http://localhost:3000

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
- Inspired by the provided Figma-style mockups
- Syne (display) + Inter (body) typography
- Glassmorphism sidebar, sticky headers
