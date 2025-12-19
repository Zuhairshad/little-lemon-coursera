# Little Lemon Restaurant Booking App

A modern, accessible React-based restaurant reservation application for Little Lemon restaurant. Built with React 18, Vite, React Router, and React Hook Form.

![Little Lemon Logo](./public/logo.svg)

## ✨ Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Booking System**: Complete reservation flow with real-time validation
- **Dynamic Time Slots**: Available times update based on selected date
- **Form Validation**: Comprehensive client-side validation using Yup
- **Accessibility**: WCAG 2.1 Level AA compliant with ARIA labels, keyboard navigation, and semantic HTML
- **Modern UI**: Clean, professional design with smooth animations and transitions
- **Mock API**: Realistic API simulation for development and testing

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd lit
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:3000`

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm run test` - Run tests with Vitest
- `npm run test:coverage` - Run tests with coverage report

## 🏗️ Project Structure

```
lit/
├── public/              # Static assets (images, icons)
├── src/
│   ├── components/      # React components
│   │   ├── layout/      # Layout components (Navbar, Footer)
│   │   └── booking/     # Booking-related components
│   ├── pages/           # Page components (Home, Booking, Confirmation)
│   ├── services/        # API services (bookingAPI)
│   ├── utils/           # Utility functions (validation)
│   ├── styles/          # Global styles
│   ├── tests/           # Test files and setup
│   ├── App.jsx          # Main application component
│   └── main.jsx         # Application entry point
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
└── package.json         # Dependencies and scripts
```

## 🎨 Tech Stack

### Core
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router v6** - Client-side routing

### Forms & Validation
- **React Hook Form** - Form state management
- **Yup** - Schema validation
- **@hookform/resolvers** - Validation integration

### Testing
- **Vitest** - Testing framework
- **React Testing Library** - Component testing
- **@testing-library/jest-dom** - DOM matchers
- **jsdom** - DOM implementation for Node.js

### Styling
- **CSS Modules** - Scoped styling
- **Modern CSS** - Custom properties, Grid, Flexbox

## 📱 Features Overview

### Homepage
- Hero section with call-to-action
- Weekly specials showcase
- Customer testimonials
- About section with restaurant story

### Booking System
- Date selection (today and future dates only)
- Dynamic time slot availability
- Guest count selection (1-10 guests)
- Occasion selection
- Customer contact information
- Special requests textarea
- Real-time form validation
- Loading states and error handling

### Confirmation Page
- Booking confirmation details
- Unique confirmation ID
- Important reservation information
- Action buttons (home, new booking)

## ♿ Accessibility Features

- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Screen reader compatible
- Color contrast compliance (WCAG AA)
- Responsive design
- Error messages linked to form fields
- Skip links for navigation

## 🧪 Testing

Run the test suite:
```bash
npm run test
```

Run tests with coverage:
```bash
npm run test:coverage
```

Tests include:
- Component rendering
- Form validation
- User interactions
- Routing and navigation
- Accessibility compliance

## 📝 Mock API

The application uses a mock API service (`src/services/bookingAPI.js`) that simulates:
- Fetching available time slots
- Submitting new reservations
- Retrieving booking details

In a production environment, replace these with actual API endpoints.

## 🎯 Form Validation Rules

### Reservation Details
- **Date**: Required, must be today or a future date
- **Time**: Required, must be from available slots
- **Guests**: Required, 1-10 guests
- **Occasion**: Required selection

### Contact Information
- **First Name**: Required, 2-50 characters, letters only
- **Last Name**: Required, 2-50 characters, letters only
- **Email**: Required, valid email format
- **Phone**: Required, valid phone number format
- **Special Requests**: Optional, max 500 characters

## 🚀 Deployment

Build the production-ready application:
```bash
npm run build
```

The optimized files will be in the `dist` directory, ready for deployment to any static hosting service (Netlify, Vercel, GitHub Pages, etc.).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is part of a portfolio/educational project.

## 📧 Contact

For questions or support, contact: info@littlelemon.com

---

**Built with ❤️ for Little Lemon Restaurant**
