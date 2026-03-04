import { useState } from 'react';
import { COLORS } from './config/theme';
import { IMG } from './config/images';
import { MENU_ITEMS, MenuItem } from './data/menuItems';
import { BottomNav } from './components/BottomNav';
import { HomePage } from './components/HomePage';
import { MenuPage } from './components/MenuPage';
import { DetailPage } from './components/DetailPage';
import { CartPage } from './components/CartPage';
import { ProfilePage } from './components/ProfilePage';

interface CartItem extends MenuItem {
  qty: number;
  size?: string;
  toppings?: string[];
  sauce?: string;
  totalPrice?: number;
}

export default function FlameKebabApp() {
  const [page, setPage] = useState('home');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: 1,
      name: 'Lamb Shish',
      price: 10,
      cat: 'Kebab',
      img: IMG.lambShish,
      rating: 4.8,
      time: 18,
      badges: ['🔥 Popular'],
      calories: 520,
      protein: 38,
      fat: 28,
      carbs: 42,
      dietaryTags: ['Halal'],
      description: 'Tender lamb skewers grilled to perfection',
      reviews: [
        { text: 'Absolutely delicious! The meat was so tender and perfectly seasoned.', author: 'Sophia M.', stars: 5 },
        { text: 'Perfectly grilled with great flavor. Highly recommend!', author: 'Marco T.', stars: 5 },
      ],
      reviewCount: 287,
      qty: 1,
      size: 'L',
      toppings: [],
      sauce: 'Garlic',
    },
    {
      id: 11,
      name: 'Ayran',
      price: 2.5,
      cat: 'Drinks',
      img: IMG.ayran,
      rating: 4.6,
      time: 2,
      badges: [],
      calories: 60,
      protein: 3,
      fat: 2,
      carbs: 5,
      dietaryTags: ['Vegetarian'],
      description: 'Traditional Turkish yogurt drink',
      reviews: [
        { text: 'Authentic Turkish yogurt drink. Perfect with kebab!', author: 'Ozcan T.', stars: 5 },
        { text: 'So refreshing and traditional. A must-have.', author: 'Aylin E.', stars: 5 },
      ],
      reviewCount: 98,
      qty: 2,
      size: '',
      toppings: [],
      sauce: '',
    },
  ]);

  const containerStyle = {
    maxWidth: 430,
    margin: '0 auto',
    minHeight: '100vh',
    backgroundColor: COLORS.bg,
    color: COLORS.text,
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    overflow: 'hidden',
  } as const;

  return (
    <div style={containerStyle}>
      {page === 'home' && (
        <HomePage
          setPage={setPage}
          setSelectedItem={setSelectedItem}
          cartCount={cart.length}
          cart={cart}
        />
      )}
      {page === 'menu' && (
        <MenuPage
          setSelectedItem={setSelectedItem}
          setPage={setPage}
          cart={cart}
          setCart={setCart}
        />
      )}
      {page === 'detail' && selectedItem && (
        <DetailPage
          selectedItem={selectedItem}
          setPage={setPage}
          cart={cart}
          setCart={setCart}
        />
      )}
      {page === 'cart' && (
        <CartPage
          cart={cart}
          setCart={setCart}
          setPage={setPage}
        />
      )}
      {page === 'profile' && <ProfilePage />}

      <BottomNav
        page={page}
        setPage={setPage}
        cartCount={cart.length}
      />
    </div>
  );
}
