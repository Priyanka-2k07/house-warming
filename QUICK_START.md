# Quick Start Guide

## 🎯 Your Invitation is Ready!

The development server is **already running** at:

### 👉 **http://localhost:5173/**

Open this URL in your web browser to see your beautiful invitation!

---

## ✅ What's Working Right Now

- ✨ Animated envelope opening
- 🕊️ Flying birds
- 🌸 Falling flower petals
- ✨ Golden sparkles
- ⏰ Live countdown timer
- 📍 Google Maps integration
- 📱 WhatsApp sharing
- 🔗 Copy link feature
- 🎵 Music toggle (needs audio file)
- 📸 Photo gallery (ready for your photos)

---

## 🚀 Quick Actions

### View Your Invitation
```
Open: http://localhost:5173/
```

### Stop the Server
Press `Ctrl + C` in the terminal

### Restart the Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

---

## 📝 Want to Customize?

### Change Event Date/Time
1. Open: `src/components/CountdownTimer.tsx`
2. Find: `new Date('2027-01-20T04:30:00+05:30')`
3. Change the date/time
4. Save the file (auto-reloads)

### Change Venue Address
1. Open: `src/components/VenueSection.tsx`
2. Update the address text
3. Update the Google Maps link
4. Save the file

### Change Family Names
1. Open: `src/components/FamilyClosing.tsx`
2. Update the `names` array
3. Save the file

### Add Photos
1. Create folder: `public/images/`
2. Add your photos
3. Open: `src/components/PhotoGallery.tsx`
4. Follow the guide in `CUSTOMIZATION_GUIDE.md`

### Add Music
1. Add audio file: `public/music.mp3`
2. Open: `src/components/MusicToggle.tsx`
3. Uncomment: `audioRef.current.src = '/music.mp3'`
4. Save the file

---

## 🌐 Deploy Online

### Easiest Method - Vercel (3 minutes!)

1. Create account at [vercel.com](https://vercel.com)
2. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```
3. Run:
   ```bash
   vercel
   ```
4. Follow the prompts
5. Done! You'll get a live URL

### Alternative - Netlify (Drag & Drop)

1. Build your site:
   ```bash
   npm run build
   ```
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag the `dist` folder
4. Done! You'll get a live URL

**See `DEPLOYMENT_GUIDE.md` for more options!**

---

## 📱 Test on Mobile

### Option 1: Same WiFi Network
1. Find your computer's IP address:
   ```bash
   ipconfig
   ```
2. Look for "IPv4 Address" (e.g., 192.168.1.100)
3. On your phone, open: `http://YOUR_IP:5173`

### Option 2: Deploy First
Deploy the site, then open the URL on your phone.

---

## 🐛 Troubleshooting

### Server Won't Start?
```bash
# Kill any process using port 5173
npx kill-port 5173

# Try again
npm run dev
```

### Changes Not Showing?
- Save the file
- Wait 1-2 seconds (auto-reload)
- Hard refresh browser: `Ctrl + Shift + R`

### Build Errors?
```bash
# Clean install
rm -rf node_modules
npm install
npm run build
```

### TypeScript Errors?
```bash
# Check for errors
npm run build
```

---

## 📚 Need More Help?

- **Full Documentation:** `README.md`
- **Customization Guide:** `CUSTOMIZATION_GUIDE.md`
- **Deployment Guide:** `DEPLOYMENT_GUIDE.md`
- **Project Overview:** `PROJECT_SUMMARY.md`

---

## 🎉 You're All Set!

1. **View it:** Open http://localhost:5173/
2. **Test it:** Try all the features
3. **Customize it:** Change text, colors, photos
4. **Deploy it:** Share with the world!

---

**Enjoy your beautiful invitation! 🏠✨**
