# Valentine's Day Website for Shivani 💕

A beautiful, interactive React + Vite website to ask Shivani to be your Valentine with multiple sections including reasons why you love her, funny roasts, love facts, and a celebration page.

## Features ✨

- **Welcome Section**: A heartfelt greeting for Shivani
- **Reasons Why I Love You**: 8 beautiful reasons displayed in a card layout
- **Funny Roasts**: Playful teasing messages (because love includes humor!)
- **Love Facts**: Scientific facts about love with emotional touch
- **Interactive Proposal**: The classic "Will you be my Valentine?" with a moving "No" button
- **Celebration Page**: Confetti-style celebration with a love GIF and heartfelt message
- **Floating Heart Animations**: Beautiful animated hearts throughout the page
- **Responsive Design**: Works perfectly on all devices (mobile, tablet, desktop)

## Tech Stack

- **React 18** - UI framework
- **Vite** - Ultra-fast build tool
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Node.js 22** - Runtime

## Setup Instructions

### Prerequisites
- Node.js 22+ (download from https://nodejs.org/)
- npm (comes with Node.js)

### Installation Steps

1. **Extract the ZIP file**
   - Unzip the downloaded file to your desired location

2. **Open Command Prompt/PowerShell in the project folder**
   - Navigate to the valentine-website folder
   - Or right-click and select "Open in terminal" (if available)

3. **Install Dependencies**
   ```bash
   npm install
   ```
   This downloads all required packages (React, Vite, Tailwind CSS, etc.)

4. **Start the Development Server**
   ```bash
   npm run dev
   ```
   The website will open automatically or you can visit: `http://localhost:5173`

5. **Build for Production** (Optional)
   ```bash
   npm run build
   ```
   Creates an optimized production build in the `dist` folder

## How to Customize

### Change the recipient's name
Open `src/App.tsx` and update "Shivani" to your Valentine's name in the Welcome section.

### Customize the reasons
Edit the `reasons` array in `src/App.tsx` (line ~12) with your own reasons.

### Add/Edit funny roasts
Edit the `roasts` array in `src/App.tsx` (line ~25) with your custom teasing messages.

### Change the love facts
Edit the `loveFacts` array in `src/App.tsx` (line ~32) with different facts.

### Update the celebration message
Find the celebration section in `src/App.tsx` and update the text.

### Change colors
Edit `src/index.css` to change the primary red/pink colors or modify the Tailwind theme in `tailwind.config.ts`.

## Troubleshooting

### "npm is not recognized"
- Make sure Node.js 22 is properly installed
- Restart Command Prompt/PowerShell after installing Node.js

### "Module not found" errors
- Run `npm install` again
- Delete `node_modules` folder and run `npm install` from scratch

### Port 5173 already in use
- The dev server will automatically use a different port (5174, 5175, etc.)
- Check the terminal output for the actual URL

### Styling looks broken
- Make sure all files are saved
- Clear browser cache (Ctrl+Shift+Delete)
- Restart the dev server

## Sharing the Website

### Option 1: Share as Web URL
1. Deploy to Vercel (free): Click "Publish" in v0
2. Share the deployment URL with Shivani

### Option 2: Share as Folder
1. Build the project: `npm run build`
2. Share the entire folder with Shivani
3. She can run `npm install && npm run dev` to view it

### Option 3: Use a USB Drive
1. Copy the entire folder to a USB drive
2. Shivani can extract and run it on her computer

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Performance Tips

- The website is optimized for fast loading
- All animations are hardware-accelerated
- Images are optimized for web

## Need Help?

1. Check the troubleshooting section above
2. Make sure Node.js 22 is installed
3. Try deleting `node_modules` and running `npm install` again

## Have Fun! 🎉

This website is designed to make your Valentine's Day proposal special and memorable. Enjoy creating this beautiful moment with Shivani!

---

Made with ❤️ for your special someone!
