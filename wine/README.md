# Wine E-Commerce Website

A fully functional wine e-commerce website prototype built with React, TypeScript, Tailwind CSS, and React Router.

## 🍷 Features

- **Homepage** with hero section and featured wine collections
- **Shop Page** with advanced filtering by wine type, price range, and region
- **Product Detail Pages** with comprehensive wine information and related products
- **Our Story Page** with vineyard history and winemaking philosophy
- **Shopping Cart** with add to cart functionality and cart management
- **Responsive Design** optimized for desktop and mobile devices
- **Toast Notifications** for user feedback
- **Elegant UI** with purple primary color (#5856D6) and wine imagery

## 🚀 Getting Started

### Prerequisites

This project is built for Figma Make and runs automatically in the Figma Make environment.

### Project Structure

```
/
├── src/
│   ├── app/
│   │   ├── App.tsx                 # Main application component with routing
│   │   ├── components/
│   │   │   ├── Header.tsx          # Navigation header with cart
│   │   │   ├── Footer.tsx          # Site footer
│   │   │   ├── ui/                 # Reusable UI components (Radix UI)
│   │   │   └── figma/              # Figma-specific components
│   │   ├── pages/
│   │   │   ├── HomePage.tsx        # Landing page with hero section
│   │   │   ├── ShopPage.tsx        # Wine catalog with filters
│   │   │   ├── ProductPage.tsx     # Individual wine details
│   │   │   ├── OurStoryPage.tsx    # About page
│   │   │   └── CartPage.tsx        # Shopping cart
│   │   └── data/
│   │       └── wines.ts            # Mock wine data
│   └── styles/
│       ├── tailwind.css            # Tailwind imports
│       ├── theme.css               # Custom theme variables
│       └── fonts.css               # Font imports
├── package.json                    # Project dependencies
└── vite.config.ts                  # Vite configuration
```

## 🎨 Design System

### Colors

- **Primary**: `#5856D6` (Purple)
- **Primary Dark**: `#4745B0`
- **Accent**: `#D4AF37` (Gold)
- **Background**: White
- **Text**: Dark gray/black

### Typography

The project uses system fonts optimized for readability across all devices.

### Components

Built with Radix UI primitives for accessibility:
- Buttons
- Cards
- Badges
- Select dropdowns
- Sliders
- Toast notifications (Sonner)

## 📦 Key Dependencies

- **React 18.3.1** - UI framework
- **React Router 7.13.0** - Client-side routing
- **Tailwind CSS 4.1.12** - Utility-first CSS
- **Lucide React** - Icon library
- **Radix UI** - Accessible component primitives
- **Sonner** - Toast notifications
- **Motion** - Animation library

## 🗺️ Routes

- `/` - Homepage
- `/shop` - Shop page with all wines
- `/product/:id` - Individual wine detail page
- `/our-story` - About/Our Story page
- `/cart` - Shopping cart page

## 📊 Wine Data Structure

Each wine includes:
- Name, year, region, type
- Price and image
- Description and vintage information
- Alcohol percentage
- Vineyard and winemaker details
- Tasting notes
- Related wines (pairing suggestions)

## 🛠️ Development Notes

### State Management

Currently uses React state for cart management. The app is designed as a frontend prototype.

### Images

All wine and vineyard images are sourced from Unsplash for high-quality stock photography.

### Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Grid layouts adapt from 1 column (mobile) to 4 columns (desktop)

## 🔧 Customization

### Adding New Wines

Edit `/src/app/data/wines.ts` and add new wine objects following the `Wine` interface.

### Changing Colors

Update CSS variables in `/src/styles/theme.css`:
```css
--color-primary: #5856D6;
--color-primary-dark: #4745B0;
```

### Adding Pages

1. Create new page component in `/src/app/pages/`
2. Add route in `/src/app/App.tsx`
3. Update navigation in `/src/app/components/Header.tsx`

## 📝 Future Enhancements

Potential features to add:
- User authentication
- Wishlist functionality
- Order history
- Wine reviews and ratings
- Advanced search
- Backend integration with Supabase
- Payment processing
- Email notifications
- Inventory management

## 📄 License

This is a prototype project built with Figma Make.

## 🙏 Acknowledgments

- Images from Unsplash
- Icons from Lucide React
- UI components from Radix UI
- Built with Figma Make
