# Valentine's Day Website - Vite Setup Guide

This is a React + Vite project with Tailwind CSS for a beautiful Valentine's Day website.

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

The website will automatically open in your browser at `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```

The built files will be in the `dist/` folder.

### 4. Preview Production Build
```bash
npm run preview
```

## Project Structure

```
valentine-website/
├── src/
│   ├── App.tsx              # Main React component
│   ├── main.tsx             # React DOM entry point
│   ├── index.css            # Global styles & Tailwind
│   ├── components/
│   │   └── Button.tsx       # Button component
│   └── lib/
│       └── utils.ts         # Utility functions (cn function)
├── index.html               # HTML entry point
├── vite.config.ts           # Vite configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```

## Features

✨ **Welcome Page**: Beautiful greeting with animated heart
💝 **Proposal Page**: Interactive "Will you be my Valentine?" with a moving No button
🎉 **Celebration Page**: Animated celebration with love GIF and heartfelt message

## Node Version

This project is compatible with Node.js 18+. The current project uses Node 22.

## Troubleshooting

### "npm: command not found"
Make sure Node.js is installed. Download from https://nodejs.org/

### Port 5173 is already in use
Vite will automatically use the next available port, or you can specify a custom port:
```bash
npm run dev -- --port 3000
```

### Styles not loading
Make sure you have Tailwind CSS dependencies installed by running `npm install`

## Deployment

You can deploy this Vite app to:
- **Vercel**: `npm run build` and deploy the `dist` folder
- **Netlify**: Connect your GitHub repo and set build command to `npm run build`
- **GitHub Pages**: Use `npm run build` and deploy from the `dist` folder

## Customization

To customize the message, edit the text in `src/App.tsx`:
- Welcome message: Around line 50
- Proposal question: Around line 75
- Celebration message: Around line 130

Enjoy creating special moments with React and Vite!
