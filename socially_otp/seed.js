const fs = require('fs');
const path = require('path');
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  fs.readFileSync(envPath, 'utf8').split('\n').forEach(line => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const idx = trimmed.indexOf('=');
    if (idx > 0) {
      const key = trimmed.slice(0, idx).trim();
      const val = trimmed.slice(idx + 1).trim();
      process.env[key] = val;
    }
  });
}

const mongoose = require('mongoose');
const User = require('./models/User');
const Post = require('./models/Post');

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected. Clearing old data...');
  await User.deleteMany({});
  await Post.deleteMany({});

  const users = await User.create([
    { fullName: 'Aanya Kapoor', username: 'aanya_k', email: 'aanya@example.com', password: 'test1234', bio: 'Traveler 🌍 | Photographer | Coffee addict ☕' },
    { fullName: 'Rohan Sharma', username: 'rohan_dev', email: 'rohan@example.com', password: 'test1234', bio: 'Full-stack developer 🚀 | Building cool things' },
    { fullName: 'Priya Mehta', username: 'priya_art', email: 'priya@example.com', password: 'test1234', bio: 'Digital artist 🎨 | Illustrator | Art is life' },
    { fullName: 'Vikram Singh', username: 'vikram_fit', email: 'vikram@example.com', password: 'test1234', bio: 'Fitness coach 💪 | Helping people get stronger every day' },
    { fullName: 'Neha Joshi', username: 'neha_writes', email: 'neha@example.com', password: 'test1234', bio: 'Writer ✍️ | Poet | Chai lover 🍵' },
    { fullName: 'Arjun Nair', username: 'arjun_chef', email: 'arjun@example.com', password: 'test1234', bio: 'Food enthusiast 🍛 | Home chef | Recipe blogger' },
  ]);

  const [aanya, rohan, priya, vikram, neha, arjun] = users;

  aanya.following.push(rohan._id, priya._id, neha._id);
  aanya.followers.push(rohan._id, vikram._id);
  rohan.following.push(aanya._id, arjun._id, vikram._id);
  rohan.followers.push(aanya._id, priya._id, neha._id);
  priya.following.push(aanya._id, neha._id);
  priya.followers.push(aanya._id, rohan._id);
  for (const u of users) await u.save();

  const posts = await Post.create([
    { 
      user: aanya._id, 
      content: 'Golden hour in Rajasthan! 🌅 The colors are absolutely magical during sunset #travel #india #photography', 
      image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800',  // ✅ ADD
      likes: [rohan._id, vikram._id, priya._id], 
      tags: ['travel','india','photography'] 
    },
    { 
      user: rohan._id, 
      content: 'Just shipped a new feature — real-time notifications using WebSockets! Three days of debugging but finally working 🚀 #coding #webdev #javascript', 
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800',  // ✅ ADD
      likes: [aanya._id, priya._id], 
      tags: ['coding','webdev','javascript'] 
    },
    { 
      user: priya._id, 
      content: 'Working on a new digital art series inspired by Indian mythology 🎨✨ So excited to share it soon! #art #digitalart #india', 
      image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800',  // ✅ ADD
      likes: [aanya._id, neha._id, rohan._id], 
      tags: ['art','digitalart','india'] 
    },
    { 
      user: vikram._id, 
      content: 'Morning workout done ✅ 5am starts are hard but the results never lie. Consistency > motivation, every single time 💪 #fitness #gym #motivation', 
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800',  // ✅ ADD
      likes: [rohan._id], 
      tags: ['fitness','gym','motivation'] 
    },
    { 
      user: neha._id, 
      content: 'Some days the words flow like rain.\nOther days you stare at the blank page and wonder.\nBut you write anyway. That\'s the craft. ✍️ #poetry #writing #words', 
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800',  // ✅ ADD
      likes: [priya._id, aanya._id, arjun._id], 
      tags: ['poetry','writing','words'] 
    },
    { 
      user: arjun._id, 
      content: 'Made dal makhani from scratch today — slow cooked for 4 hours 🍛 Some things just cannot be rushed. Recipe dropping on Sunday! #food #cooking #recipe', 
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800',  // ✅ ADD
      likes: [aanya._id, neha._id, vikram._id, rohan._id], 
      tags: ['food','cooking','recipe'] 
    },
    { 
      user: aanya._id, 
      content: 'Weekend trip to Manali was absolutely incredible ❄️ The mountains have a way of putting everything in perspective. #travel #mountains #himalayas', 
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',  // ✅ ADD
      likes: [priya._id, arjun._id], 
      tags: ['travel','mountains','himalayas'] 
    },
    { 
      user: rohan._id, 
      content: 'Pro tip: Read your error messages carefully. 90% of the time the answer is right there 😅 #coding #devlife #debugging', 
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800',  // ✅ ADD
      likes: [priya._id, vikram._id], 
      tags: ['coding','devlife'] 
    },
  ]);

  posts[0].comments.push(
    { user: rohan._id, text: 'Stunning shot! Which lens?' },
    { user: priya._id, text: 'Adding this to my bucket list!' }
  );
  posts[1].comments.push(
    { user: aanya._id, text: 'Congrats!! 🎉 That\'s huge!' },
    { user: priya._id, text: 'WebSockets are so satisfying when they work lol' }
  );
  posts[4].comments.push(
    { user: aanya._id, text: 'This hit different today 💙' }
  );
  posts[5].comments.push(
    { user: aanya._id, text: 'Need this recipe ASAP 😍' },
    { user: rohan._id, text: 'Bro 4 hours?? Dedication 🫡' }
  );
  for (const p of posts) await p.save();

  console.log('✅ Seeded successfully!');
  console.log('   Demo login: aanya@example.com / test1234');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
