import { useState, useEffect } from 'react';
import { COLORS } from '../config/theme';
import { IMG } from '../config/images';
import { MENU_ITEMS, MenuItem } from '../data/menuItems';

interface CartItem {
  id: number;
  qty: number;
  [key: string]: any;
}

interface HomePageProps {
  setPage: (page: string) => void;
  setSelectedItem: (item: MenuItem) => void;
  cartCount: number;
  cart: CartItem[];
}

export function HomePage({ setPage, setSelectedItem, cartCount, cart }: HomePageProps) {
  const [timeLeft, setTimeLeft] = useState('2h 34m');

  useEffect(() => {
    const targetTime = 2 * 60 * 60 + 34 * 60; // 2h 34m in seconds
    let secondsLeft = targetTime;

    const interval = setInterval(() => {
      secondsLeft -= 60;
      if (secondsLeft <= 0) {
        clearInterval(interval);
        setTimeLeft('0m');
      } else {
        const hours = Math.floor(secondsLeft / 3600);
        const minutes = Math.floor((secondsLeft % 3600) / 60);
        setTimeLeft(`${hours}h ${minutes}m`);
      }
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const featuredItems = MENU_ITEMS.filter(item => item.badges.includes('🔥 Popular')).slice(0, 3);

  return (
    <div style={{ paddingBottom: 100 }}>
      {/* Header */}
      <div style={{
        background: COLORS.gradient,
        padding: '20px',
        textAlign: 'center',
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        boxShadow: '0 6px 24px rgba(230,57,70,0.45)',
      }}>
        <div style={{
          fontSize: 28,
          fontWeight: 900,
          color: COLORS.text,
          letterSpacing: 2,
          textTransform: 'uppercase',
        }}>
          🔥 FLAME KEBAB 🔥
        </div>
      </div>

      {/* Hero Section */}
      <div style={{
        position: 'relative',
        height: 300,
        marginTop: 20,
        marginLeft: 16,
        marginRight: 16,
        borderRadius: 16,
        overflow: 'hidden',
        cursor: 'pointer',
      }}>
        <img src={IMG.hero} alt="Hero" style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }} />
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
          padding: '30px 20px 20px',
          textAlign: 'center',
        }}>
          <div style={{
            color: COLORS.text,
            fontSize: 18,
            fontWeight: 'bold',
            marginBottom: 12,
            textTransform: 'uppercase',
          }}>
            Experience the Flame. Taste the Passion.
          </div>
          <button onClick={() => setPage('menu')} style={{
            background: COLORS.gradient,
            color: COLORS.text,
            border: 'none',
            padding: '12px 32px',
            fontSize: 14,
            fontWeight: 900,
            borderRadius: 8,
            cursor: 'pointer',
            boxShadow: '0 6px 24px rgba(230,57,70,0.45)',
            textTransform: 'uppercase',
          }}>
            ORDER NOW
          </button>
        </div>
      </div>

      {/* Deals of the Day */}
      <div style={{ padding: '20px 16px 0' }}>
        <div style={{
          fontSize: 14,
          fontWeight: 900,
          color: COLORS.text,
          textTransform: 'uppercase',
          marginBottom: 12,
        }}>
          ⏰ Deals of the Day
        </div>
        <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8 }}>
          {['2x1 WRAPS', 'FREE DELIVERY OVER €25'].map((deal, idx) => (
            <div key={idx} style={{
              minWidth: 180,
              padding: 16,
              border: `1.5px solid ${COLORS.orange}`,
              borderRadius: 12,
              boxShadow: `0 0 12px rgba(255,107,53,0.35)`,
              backgroundColor: COLORS.cardBg,
            }}>
              <div style={{
                fontSize: 12,
                fontWeight: 900,
                color: COLORS.orange,
                textTransform: 'uppercase',
              }}>
                {deal}
              </div>
              <div style={{
                fontSize: 11,
                color: COLORS.gray,
                marginTop: 8,
              }}>
                ⏱️ {timeLeft} left
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reorder Banner */}
      {cart.length > 0 && (
        <div style={{
          margin: '16px',
          padding: 16,
          background: COLORS.gradient,
          borderRadius: 12,
          textAlign: 'center',
          cursor: 'pointer',
          boxShadow: '0 6px 24px rgba(230,57,70,0.45)',
        }} onClick={() => setPage('cart')}>
          <div style={{
            color: COLORS.text,
            fontWeight: 900,
            textTransform: 'uppercase',
            fontSize: 14,
          }}>
            🔄 Reorder Last Order
          </div>
        </div>
      )}

      {/* Status Badge */}
      <div style={{
        margin: '16px',
        padding: 12,
        backgroundColor: COLORS.cardBg,
        borderRadius: 8,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}>
        <span style={{ color: COLORS.success, fontSize: 12 }}>●</span>
        <span style={{
          fontSize: 12,
          color: COLORS.lightGray,
        }}>
          Open Now • Delivery ~25 min
        </span>
      </div>

      {/* Featured Items */}
      <div style={{ padding: '20px 16px 0' }}>
        <div style={{
          fontSize: 14,
          fontWeight: 900,
          color: COLORS.text,
          textTransform: 'uppercase',
          marginBottom: 12,
        }}>
          ⭐ Featured Items
        </div>
        <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8 }}>
          {featuredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                setSelectedItem(item);
                setPage('detail');
              }}
              style={{
                minWidth: 140,
                border: `1.5px solid ${COLORS.orange}`,
                borderRadius: 12,
                overflow: 'hidden',
                backgroundColor: COLORS.cardBg,
                boxShadow: `0 0 12px rgba(255,107,53,0.35)`,
                cursor: 'pointer',
              }}
            >
              <img src={item.img} alt={item.name} style={{
                width: '100%',
                height: 100,
                objectFit: 'cover',
              }} />
              <div style={{ padding: 8 }}>
                <div style={{
                  fontSize: 12,
                  fontWeight: 900,
                  color: COLORS.text,
                  textTransform: 'uppercase',
                }}>
                  {item.name}
                </div>
                <div style={{
                  fontSize: 10,
                  color: COLORS.orange,
                  fontWeight: 'bold',
                  marginTop: 4,
                }}>
                  €{item.price.toFixed(2)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
