# Flame Kebab - Lovable-Compatible Vite + React + TypeScript

A complete, production-ready Flame Kebab ordering application built with Vite, React 18, and TypeScript.

## Project Structure

```
flame-kebab/
├── index.html                 # HTML entry point
├── package.json              # Dependencies (React 18.3.1, Vite 5.4)
├── vite.config.ts            # Vite configuration
├── tsconfig.json             # TypeScript configuration
├── tsconfig.node.json        # Node TypeScript configuration
├── postcss.config.js         # PostCSS configuration
├── tailwind.config.ts        # Tailwind CSS configuration
│
└── src/
    ├── main.tsx              # React app entry point
    ├── App.tsx               # Main app component with routing
    ├── index.css             # Global styles
    ├── vite-env.d.ts         # Vite type definitions
    │
    ├── config/
    │   ├── theme.ts          # COLORS design tokens (11 colors)
    │   └── images.ts         # IMG object with all 19 image URLs
    │
    ├── data/
    │   └── menuItems.ts      # MENU_ITEMS array with TypeScript interfaces
    │
    └── components/
        ├── BottomNav.tsx     # Navigation component
        ├── HomePage.tsx      # Home page with featured items
        ├── MenuPage.tsx      # Menu page with filtering & sorting
        ├── DetailPage.tsx    # Product detail page
        ├── CartPage.tsx      # Shopping cart
        └── ProfilePage.tsx   # User profile
```

## Key Features

- **TypeScript Interfaces**: Full type safety with MenuItem, CartItem, Review interfaces
- **Component Architecture**: 6 page components + 1 navigation component
- **Design Tokens**: Centralized color palette in `src/config/theme.ts`
- **Image Management**: All 19 product images centralized in `src/config/images.ts`
- **Complete App Logic**: State management, cart system, filtering, sorting
- **Inline Styles**: All styling preserved from original JSX (no Tailwind classes used)
- **Responsive**: Mobile-first design (max-width: 430px)

## Installation & Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Migrating Images to Supabase

To migrate the product images from the current Supabase URLs to your own:

1. Update `/src/config/images.ts`:
```typescript
export const IMG = {
  hero: 'YOUR_SUPABASE_URL/your-storage-bucket/...',
  // ... other images
};
```

Or fetch from a database:
```typescript
// Optionally fetch image URLs from your backend
const imageUrls = await fetchImageUrls();
```

## Design Tokens

Color palette defined in `/src/config/theme.ts`:
- Primary: `#FF6B35` (orange)
- Secondary: `#E63946` (red)
- Dark background: `#0A0A0A`
- Card background: `#141414`
- Text: `#FFFFFF`

## Data Structure

### MenuItem Interface
```typescript
interface MenuItem {
  id: number;
  name: string;
  price: number;
  cat: string;
  img: string;
  rating: number;
  time: number;
  badges: string[];
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  dietaryTags: string[];
  description: string;
  reviews: Review[];
  reviewCount: number;
}
```

### CartItem Interface (extends MenuItem)
```typescript
interface CartItem extends MenuItem {
  qty: number;
  size?: string;
  toppings?: string[];
  sauce?: string;
  totalPrice?: number;
}
```

## Browser Compatibility

- Modern browsers with ES2020 support
- Responsive design optimized for mobile (430px max-width)
- All inline styles, no external CSS dependencies (except Tailwind config)

## Notes

- All original JSX logic and inline styles are preserved exactly
- No Tailwind utility classes are used (kept all inline styles)
- The app starts with a pre-populated cart for demo purposes
- All 18 menu items with complete data are included
- Ready for Lovable import and further customization
