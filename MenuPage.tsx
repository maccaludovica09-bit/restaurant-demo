import { useState } from 'react';
import { COLORS } from '../config/theme';
import { MENU_ITEMS, MenuItem } from '../data/menuItems';

interface CartItem extends MenuItem {
  qty: number;
  size?: string;
  toppings?: string[];
  sauce?: string;
}

interface MenuPageProps {
  setSelectedItem: (item: MenuItem) => void;
  setPage: (page: string) => void;
  cart: CartItem[];
  setCart: (cart: CartItem[]) => void;
}

export function MenuPage({ setSelectedItem, setPage, cart, setCart }: MenuPageProps) {
  const [activeCat, setActiveCat] = useState('Kebab');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('Popular');

  const categories = ['Kebab', 'Wraps', 'Drinks', 'Sides'];
  let filtered = MENU_ITEMS.filter(item => item.cat === activeCat);

  if (search) {
    filtered = filtered.filter(item =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (sortBy === 'Price') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'Rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  const addToCart = (item: MenuItem) => {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
      setCart(cart.map(c =>
        c.id === item.id ? { ...c, qty: c.qty + 1 } : c
      ) as CartItem[]);
    } else {
      setCart([...cart, { ...item, qty: 1, size: 'L', toppings: [], sauce: 'Garlic' } as CartItem]);
    }
  };

  const addComboToCart = () => {
    const adanaKebab = MENU_ITEMS.find(i => i.id === 3);
    const cola = MENU_ITEMS.find(i => i.id === 14);
    const loadedFries = MENU_ITEMS.find(i => i.id === 15);

    const comboItem: any = {
      id: 999,
      name: 'Combo Deal',
      price: 14.99,
      cat: 'Combo',
      qty: 1,
      size: 'L',
      toppings: [],
      sauce: 'Garlic',
      items: [adanaKebab, cola, loadedFries],
    };

    setCart([...cart, comboItem]);
  };

  return (
    <div style={{ paddingBottom: 100 }}>
      {/* Search */}
      <div style={{ padding: 16 }}>
        <input
          type="text"
          placeholder="Search menu..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: '100%',
            padding: '12px 16px',
            borderRadius: 24,
            border: `1.5px solid ${COLORS.orange}`,
            backgroundColor: COLORS.cardBg,
            color: COLORS.text,
            outline: 'none',
            boxShadow: `0 0 12px rgba(255,107,53,0.35)`,
            fontSize: 14,
          }}
        />
      </div>

      {/* Categories */}
      <div style={{
        display: 'flex',
        gap: 8,
        padding: '0 16px',
        marginBottom: 16,
        overflowX: 'auto',
      }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            style={{
              padding: '8px 16px',
              borderRadius: 20,
              border: 'none',
              backgroundColor: activeCat === cat ? COLORS.orange : 'transparent',
              color: activeCat === cat ? COLORS.bg : COLORS.lightGray,
              fontWeight: 'bold',
              cursor: 'pointer',
              fontSize: 13,
              whiteSpace: 'nowrap',
              textTransform: 'uppercase',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Sort */}
      <div style={{
        padding: '0 16px 16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{
            padding: '8px 12px',
            borderRadius: 8,
            border: `1px solid ${COLORS.gray}`,
            backgroundColor: COLORS.cardBg,
            color: COLORS.text,
            fontSize: 12,
            cursor: 'pointer',
          }}
        >
          <option>Popular</option>
          <option>Price</option>
          <option>Rating</option>
        </select>
      </div>

      {/* Combo Banner */}
      <div
        onClick={addComboToCart}
        style={{
          margin: '0 16px 16px',
          padding: 16,
          background: COLORS.gradient,
          borderRadius: 12,
          boxShadow: '0 6px 24px rgba(230,57,70,0.45)',
          cursor: 'pointer',
        }}
      >
        <div style={{
          color: COLORS.text,
          fontWeight: 900,
          textTransform: 'uppercase',
          fontSize: 13,
        }}>
          🎁 COMBO: Kebab + Drink + Fries = €14.99
        </div>
      </div>

      {/* Menu Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 12,
        padding: '0 16px',
      }}>
        {filtered.map((item) => (
          <div
            key={item.id}
            style={{
              border: `1.5px solid ${COLORS.orange}`,
              borderRadius: 12,
              overflow: 'hidden',
              backgroundColor: COLORS.cardBg,
              boxShadow: `0 0 12px rgba(255,107,53,0.35)`,
            }}
          >
            {/* Top Bar */}
            <div style={{
              background: COLORS.gradient,
              padding: '8px 12px',
              color: COLORS.text,
              fontWeight: 900,
              fontSize: 12,
              textTransform: 'uppercase',
            }}>
              {item.name}
            </div>

            {/* Image */}
            <div style={{
              position: 'relative',
              height: 120,
              overflow: 'hidden',
            }}>
              <img src={item.img} alt={item.name} style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }} />
              {/* Badges */}
              <div style={{
                position: 'absolute',
                top: 8,
                right: 8,
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}>
                {item.badges.map((badge, idx) => (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: COLORS.orange,
                      color: COLORS.bg,
                      padding: '4px 8px',
                      borderRadius: 12,
                      fontSize: 10,
                      fontWeight: 'bold',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {badge}
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Bar */}
            <div style={{
              background: COLORS.gradient,
              padding: 8,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <div style={{
                color: COLORS.text,
                fontWeight: 'bold',
                fontSize: 13,
              }}>
                €{item.price.toFixed(2)}
              </div>
              <button
                onClick={() => addToCart(item)}
                style={{
                  background: COLORS.orange,
                  color: COLORS.bg,
                  border: 'none',
                  padding: '6px 12px',
                  borderRadius: 6,
                  fontSize: 11,
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  textTransform: 'uppercase',
                }}
              >
                Add
              </button>
            </div>

            {/* Dietary Tags */}
            {item.dietaryTags.length > 0 && (
              <div style={{
                padding: '4px 8px',
                backgroundColor: COLORS.cardBg,
                fontSize: 10,
                color: COLORS.gray,
                textAlign: 'center',
              }}>
                {item.dietaryTags.map((tag, i) => (
                  <span key={i}>
                    {tag}{i < item.dietaryTags.length - 1 ? ' • ' : ''}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
