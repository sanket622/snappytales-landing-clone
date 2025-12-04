# Snappy Tales Landing Page Clone

A pixel-perfect clone of the Snappy Tales landing page built with Next.js, React, and Tailwind CSS.

## Features

- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Clean component-based architecture
- ✅ Smooth scrolling navigation
- ✅ Modern UI with Tailwind CSS
- ✅ TypeScript for type safety
- ✅ Optimized performance

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Custom-built components

## Project Structure

```
snappytales-landing-clone/
├── app/
│   ├── globals.css          # Global styles and animations
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main landing page
├── components/
│   ├── Header.tsx           # Navigation header
│   ├── Hero.tsx             # Hero section
│   ├── Features.tsx         # Features section
│   ├── About.tsx            # About section
│   ├── Testimonials.tsx     # Testimonials section
│   ├── CTA.tsx              # Call-to-action section
│   └── Footer.tsx           # Footer component
└── public/                  # Static assets
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Components

### Header
- Fixed navigation bar with smooth scroll behavior
- Responsive mobile menu
- Logo and navigation links
- CTA button

### Hero
- Large hero section with gradient background
- Main headline and subheading
- CTA buttons
- Statistics/trust indicators
- Animated blob decorations

### Features
- Grid layout of feature cards
- Icon-based features
- Hover effects

### About
- Two-column layout
- Feature list with checkmarks
- Visual placeholder

### Testimonials
- Three-column testimonial cards
- Star ratings
- User avatars and information

### CTA
- Gradient background section
- Prominent call-to-action buttons

### Footer
- Multi-column footer layout
- Social media links
- Navigation links
- Copyright information

## Customization

To match the exact Snappy Tales design:

1. **Colors**: Update Tailwind color classes in components to match the original palette
2. **Typography**: Adjust font sizes and weights in component classes
3. **Spacing**: Modify padding and margin values to match original spacing
4. **Content**: Replace placeholder text with actual Snappy Tales content
5. **Images**: Add actual images to replace placeholder visuals

## Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

This is a clone project built from scratch without using pre-built templates. All components are custom-built and follow React best practices.

## License

This project is for educational/demonstration purposes.
