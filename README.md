# Premium Housewarming Invitation Website

A beautiful, interactive digital invitation for a traditional Indian housewarming ceremony (Gruhapravesam).

## Features

✨ **Premium Design**
- Royal traditional Indian aesthetics with modern animations
- Sage green and royal gold color palette
- Elegant typography with Playfair Display and Inter fonts

🎬 **Interactive Opening Experience**
- Animated envelope with golden glow
- Beautiful opening animation
- Flying birds, falling petals, and golden sparkles

⏰ **Live Countdown Timer**
- Real-time countdown to the event
- Displays days, hours, minutes, and seconds

📍 **Venue Integration**
- Direct Google Maps integration
- One-click navigation to the venue

📱 **Fully Responsive**
- Mobile-first design
- Works perfectly on all devices
- Touch-friendly interactions

🎵 **Background Music**
- Optional traditional instrumental music
- User-controlled toggle

🎨 **Decorative Animations**
- Flying birds
- Falling flower petals
- Golden sparkles
- Smooth scroll animations

📤 **Share Functionality**
- WhatsApp sharing
- Copy invitation link
- Easy social sharing

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Event Details

**Event:** Housewarming Ceremony (Gruhapravesam)  
**Date:** 20th January 2027  
**Time:** 4:30 AM – 6:00 AM  
**Venue:** 580 Nethaji Nagar, Valudhareddy, Villupuram

## Customization

### Adding Photos

Replace the placeholder images in the `PhotoGallery` component with actual family and house photos.

### Adding Background Music

1. Add your audio file to the `public` folder
2. Update the audio source in `src/components/MusicToggle.tsx`

```typescript
audioRef.current.src = '/your-music-file.mp3'
```

### Changing Event Details

Update the event details in the respective components:
- `CountdownTimer.tsx` - Change the event date
- `EventDetails.tsx` - Update date and time display
- `VenueSection.tsx` - Change venue address
- `ShareButtons.tsx` - Update share message

## Technologies Used

- **React** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Accessibility

- Respects `prefers-reduced-motion` for users who prefer minimal animations
- Semantic HTML
- ARIA labels for interactive elements
- Keyboard navigation support

## License

Private - For personal use only

---

Made with ❤️ for a special celebration
