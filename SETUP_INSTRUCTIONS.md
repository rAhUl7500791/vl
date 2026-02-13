# Valentine's Day Website - Setup Instructions

## Prerequisites
- Node.js 22.x installed on your system
- npm or npm package manager

## Step-by-Step Installation

### 1. Extract the ZIP file
Extract the downloaded ZIP file to your desired location.

### 2. Open Command Prompt/PowerShell
Navigate to the project folder:
```bash
cd path\to\valentine-website
```

### 3. Install Dependencies
Run the following command to install all required packages:
```bash
npm install
```

**Important:** This step downloads and installs all the necessary packages. It may take a few minutes depending on your internet speed.

### 4. Start the Development Server
Once installation is complete, run:
```bash
npm run dev
```

You should see output like:
```
> valentine-website@0.1.0 dev
> next dev

  ▲ Next.js 16.0.0
  - Local:        http://localhost:3000
```

### 5. Open in Your Browser
Open your web browser and go to:
```
http://localhost:3000
```

## Troubleshooting

### Issue: "next is not recognized as an internal or external command"
**Solution:** You need to run `npm install` first before running `npm run dev`.

### Issue: Port 3000 already in use
**Solution:** The dev server will automatically try the next available port. Check the console output for the correct URL.

### Issue: npm install fails
**Solution:** 
- Make sure you have Node.js 22 installed: `node --version`
- Clear npm cache: `npm cache clean --force`
- Try installing again: `npm install`

## Features

Your Valentine's Day website includes:
- Beautiful romantic opening message
- Interactive "Will you be my Valentine?" proposal
- Moving "No" button that avoids clicks
- Clickable "Yes" button
- Celebration page with love GIF and message
- Fully responsive design for all devices

## Customization

To personalize the website further:
1. Edit `/app/page.tsx` to change messages and colors
2. Modify `/app/globals.css` to adjust the theme colors
3. Replace the love GIF in `/public/love-celebration.gif`

Enjoy your Valentine's Day website!
