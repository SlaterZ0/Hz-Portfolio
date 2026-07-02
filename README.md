# Muhammad Hazim - Portfolio Website

Personal portfolio website for Muhammad Hazim bin Mohd Rizal, a Technology & Transformation Analyst at Deloitte Consulting SEA with a Software Engineering background from Universiti Kebangsaan Malaysia specializing in Multimedia System Development. Built with React, TypeScript, Redux, and shadcn/ui components.

## Features

- ✨ Modern and clean UI with shadcn/ui components
- 🎨 Dark/Light theme toggle
- 📱 Fully responsive design for all devices
- 🚀 Built with Vite for fast development
- 🔄 Redux Toolkit for state management
- 🛣️ React Router for navigation
- 💅 Tailwind CSS for styling
- 📦 Component-based architecture with proper exports

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Redux Toolkit** - State management
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Lucide React** - Icons

## Project Structure

```
portfolio-website/
├── src/
│   ├── components/          # Reusable components
│   │   ├── ui/             # shadcn UI components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   └── index.ts
│   │   ├── Header.tsx      # Navigation header
│   │   ├── Hero.tsx        # Hero section
│   │   ├── About.tsx       # About section
│   │   ├── Projects.tsx    # Projects showcase
│   │   ├── Skills.tsx      # Skills display
│   │   ├── Contact.tsx     # Contact form
│   │   ├── Footer.tsx      # Footer
│   │   └── index.ts        # Component exports
│   ├── pages/              # Page components
│   │   ├── Home.tsx
│   │   ├── AboutPage.tsx
│   │   ├── ProjectsPage.tsx
│   │   ├── SkillsPage.tsx
│   │   ├── ContactPage.tsx
│   │   └── index.ts
│   ├── store/              # Redux store
│   │   ├── slices/
│   │   │   ├── themeSlice.ts
│   │   │   └── portfolioSlice.ts
│   │   ├── store.ts
│   │   └── hooks.ts
│   ├── lib/                # Utility functions
│   │   └── utils.ts
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn/pnpm

### Installation

1. Navigate to the project directory:
```bash
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Customization

### Update Personal Information

1. **Hero Section** (`src/components/Hero.tsx`):
   - Update your name, title, and bio
   - Change profile image/initials
   - Update social media links

2. **Projects** (`src/store/slices/portfolioSlice.ts`):
   - Add/edit your projects in the initial state
   - Include project details, technologies, and links

3. **Skills** (`src/store/slices/portfolioSlice.ts`):
   - Update your skills and proficiency levels
   - Organize by categories

4. **Contact Info** (`src/components/Contact.tsx`):
   - Update email, phone, and location
   - Configure form submission handler

5. **Footer** (`src/components/Footer.tsx`):
   - Update copyright information
   - Add/modify social links

### Theme Customization

Edit `src/index.css` to customize:
- Color scheme
- Font sizes
- Spacing
- Border radius

### Add More Components

All components are exported from `src/components/index.ts`. To add a new component:

1. Create the component in `src/components/`
2. Export it in `src/components/index.ts`
3. Use it anywhere in your app

## Routing

The app uses React Router with the following routes:

- `/` - Home page with hero section
- `/about` - About page
- `/projects` - Projects showcase
- `/skills` - Skills and technologies
- `/contact` - Contact form

## State Management

Redux Toolkit is used for global state management:

- **Theme Slice**: Manages dark/light theme
- **Portfolio Slice**: Manages projects, skills, and active section

Use the custom hooks:
```typescript
import { useAppDispatch, useAppSelector } from '@/store/hooks'
```

## Responsive Design

The website is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

All components use Tailwind CSS responsive utilities (sm:, md:, lg:, xl:).

## Building for Production

```bash
npm run build
```

The build output will be in the `dist` folder, ready to deploy to any static hosting service.

## Deployment

You can deploy this portfolio to:
- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages
- Any static hosting service

## License

MIT License - feel free to use this template for your own portfolio!

## Contributing

This is a personal portfolio template. Feel free to fork and customize it for your own use!

