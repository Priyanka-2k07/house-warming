# Customization Guide

This guide will help you customize the housewarming invitation website to fit your needs.

## Table of Contents

1. [Adding Photos](#adding-photos)
2. [Adding Background Music](#adding-background-music)
3. [Changing Event Details](#changing-event-details)
4. [Customizing Colors](#customizing-colors)
5. [Modifying Text Content](#modifying-text-content)
6. [Adjusting Animations](#adjusting-animations)

---

## Adding Photos

### Step 1: Prepare Your Photos

1. Collect family photos and house photos
2. Optimize them for web (recommended: max 1200px width, compressed)
3. Save them in the `public/images` folder with descriptive names

### Step 2: Update PhotoGallery Component

Open `src/components/PhotoGallery.tsx` and replace the placeholder data:

```typescript
const photos = [
  { id: 1, src: '/images/family-1.jpg', alt: 'Family Portrait' },
  { id: 2, src: '/images/family-2.jpg', alt: 'Family Celebration' },
  { id: 3, src: '/images/house-exterior.jpg', alt: 'New Home Exterior' },
  { id: 4, src: '/images/house-interior.jpg', alt: 'Living Room' },
]
```

Then update the JSX to display actual images:

```tsx
<div className="aspect-square bg-gradient-to-br from-sage-100 to-gold-50 rounded-2xl shadow-lg border-2 border-gold-200/50 overflow-hidden">
  <img 
    src={photo.src} 
    alt={photo.alt}
    className="w-full h-full object-cover"
  />
  {/* ... rest of the code */}
</div>
```

---

## Adding Background Music

### Step 1: Get Your Music File

1. Find a traditional instrumental music file (MP3 format recommended)
2. Ensure you have the right to use it (royalty-free or licensed)
3. Save it in the `public` folder as `music.mp3`

### Step 2: Update MusicToggle Component

Open `src/components/MusicToggle.tsx` and uncomment the audio source line:

```typescript
useEffect(() => {
  audioRef.current = new Audio()
  audioRef.current.src = '/music.mp3' // Add your music file name here
  audioRef.current.loop = true
  audioRef.current.volume = 0.3
  // ... rest of the code
})
```

---

## Changing Event Details

### Date and Time

**File:** `src/components/CountdownTimer.tsx`

```typescript
const eventDate = new Date('2027-01-20T04:30:00+05:30').getTime()
```

**File:** `src/components/EventDetails.tsx`

```tsx
<p className="text-3xl font-serif font-bold text-gold-600 mb-2">
  20th January 2027  {/* Change this */}
</p>

<p className="text-3xl font-serif font-bold text-sage-700 mb-2">
  4:30 AM – 6:00 AM  {/* Change this */}
</p>
```

### Venue Address

**File:** `src/components/VenueSection.tsx`

```tsx
<p className="text-xl md:text-2xl font-serif text-sage-800 leading-relaxed">
  580 Nethaji Nagar,  {/* Change this */}
  <br />
  Valudhareddy,       {/* Change this */}
  <br />
  Villupuram.         {/* Change this */}
</p>
```

### Google Maps Link

**File:** `src/components/VenueSection.tsx`

```typescript
const handleOpenMaps = () => {
  window.open('https://goo.gl/maps/YOUR_NEW_LINK_HERE', '_blank')
}
```

### Family Names

**File:** `src/components/FamilyClosing.tsx`

```typescript
const names = [
  'First Name',
  'Second Name', 
  'Third Name',
  'Fourth Name'
]
```

### Share Message

**File:** `src/components/ShareButtons.tsx`

```typescript
const shareMessage = `You're invited to our Housewarming Ceremony (Gruhapravesam)!

📅 Date: 20th January 2027
⏰ Time: 4:30 AM - 6:00 AM
📍 Venue: Your Venue Address Here

We would be honored by your presence and blessings.

View invitation: ${window.location.href}`
```

---

## Customizing Colors

**File:** `tailwind.config.js`

The color palette uses three main colors: Sage Green, Royal Gold, and Ivory.

```javascript
colors: {
  sage: {
    // ... adjust these values
    500: '#5f7261',  // Main sage color
  },
  gold: {
    // ... adjust these values
    500: '#D4AF37',  // Main gold color
  },
  ivory: {
    // ... adjust these values
    50: '#fefdfb',   // Main ivory color
  },
}
```

To change colors throughout the site, modify these values and the site will update automatically.

---

## Modifying Text Content

### Invitation Message

**File:** `src/components/InvitationHero.tsx`

```tsx
<p className="text-base md:text-lg text-sage-700 leading-relaxed text-balance">
  Your custom invitation message goes here...
</p>
```

### Page Title

**File:** `index.html`

```html
<title>Your Custom Title Here</title>
<meta name="description" content="Your custom description here" />
```

---

## Adjusting Animations

### Reducing Animation Intensity

If animations feel too intense, you can reduce them:

**Falling Petals:**  
File: `src/components/FallingPetals.tsx`

```typescript
// Reduce number of petals
Array.from({ length: 8 }, ...) // Change from 15 to 8
```

**Flying Birds:**  
File: `src/components/FlyingBirds.tsx`

```typescript
// Reduce number of birds
Array.from({ length: 3 }, ...) // Change from 5 to 3
```

**Golden Sparkles:**  
File: `src/components/GoldenSparkles.tsx`

```typescript
// Reduce sparkles
Array.from({ length: 4 }, ...) // Change from 8 to 4
```

### Disabling Specific Animations

In `src/App.tsx`, you can comment out animation components:

```tsx
{/* <FlyingBirds /> */}  {/* Comment this line to disable birds */}
{/* <FallingPetals /> */}  {/* Comment this line to disable petals */}
{/* <GoldenSparkles /> */}  {/* Comment this line to disable sparkles */}
```

---

## Tips

1. **Test on Mobile:** Always test your changes on mobile devices
2. **Image Optimization:** Use tools like TinyPNG to compress images
3. **Preview Before Deploy:** Run `npm run build` and `npm run preview` to see the final result
4. **Keep Backups:** Keep a copy of the original files before making changes

---

## Need Help?

If you encounter issues:

1. Check the browser console for errors (F12 → Console tab)
2. Ensure all file paths are correct
3. Run `npm install` if you get dependency errors
4. Clear browser cache (Ctrl+Shift+Delete)

Enjoy your beautiful invitation website! 🎉
