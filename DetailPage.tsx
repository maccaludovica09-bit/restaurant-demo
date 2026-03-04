import { useState } from 'react';
import { COLORS } from '../config/theme';
import { MENU_ITEMS, MenuItem } from '../data/menuItems';

interface CartItem extends MenuItem {
  qty: number;
  size?: string;
  toppings?: string[];
  sauce?: string;
  totalPrice?: number;
}

interface Topping {
  name: string;
  price: number;
}

interface DetailPageProps {
  selectedItem: MenuItem;
  setPage: (page: string) => void;
  cart: CartItem[];
  setCart: (cart: CartItem[]) => void;
}

export function DetailPage({ selectedItem, setPage, cart, setCart }: DetailPageProps) {
  const [size, setSize] = useState('L');
  const [toppings, setToppings] = useState<string[]>([]);
  const [sauce, setSauce] = useState('Garlic');
  const [qty, setQty] = useState(1);
  const [nutritionOpen, setNutritionOpen] = useState(false);

  const toppingOptions: Topping[] = [
    { name: 'Hummus', price: 0.75 },
    { name: 'Tzatziki', price: 0.75 },
    { name: 'Feta', price: 0.75 },
    { name: 'Olives', price: 0.75 },
  ];

  const toggleTopping = (name: string) => {
    if (toppings.includes(name)) {
      setToppings(toppings.filter(t => t !== name));
    } else {
      setToppings([...toppings, name]);
    }
  };

  const toppingPrice = toppings.length * 0.75;
  const basePrice = selectedItem.price;
  const totalPrice = (basePrice + toppingPrice) * qty;

  const addToCart = () => {
    const cartItem: CartItem = {
      ...selectedItem,
      qty,
      size,
      toppings,
      sauce,
      totalPrice,
    };

    const existing = cart.find(c => c.id === selectedItem.id);
    if (existing) {
      setCart(cart.map(c =>
        c.id === selectedItem.id
          ? { ...c, qty: c.qty + qty }
          : c
      ) as CartItem[]);
    } else {
      setCart([...cart, cartItem]);
    }

    setPage('cart');
  };

  const suggestedItems = MENU_ITEMS.filter(i => i.cat === selectedItem.cat && i.id !== selectedItem.id).slice(0, 3);

  return (
    <div style={{ paddingBottom: 100 }}>
      {/* Image Gallery */}
      <div style={{
        position: 'relative',
        height: 300,
        overflow: 'hidden',
      }}>
        <img src={selectedItem.img} alt={selectedItem.name} style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }} />
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
          padding: '30px 20px 20px',
        }}>
          <div style={{
            fontSize: 20,
            fontWeight: 900,
            color: COLORS.text,
            textTransform: 'uppercase',
          }}>
            {selectedItem.name}
          </div>
          <div style={{
            fontSize: 18,
            color: COLORS.orange,
            fontWeight: 'bold',
            marginTop: 8,
          }}>
            €{selectedItem.price.toFixed(2)}
          </div>
        </div>

        {/* Dot Indicators */}
        <div style={{
          position: 'absolute',
          bottom: 10,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: 6,
        }}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: i === 0 ? COLORS.orange : COLORS.gray,
              }}
            />
          ))}
        </div>
      </div>

      {/* Info Section */}
      <div style={{ padding: '16px' }}>
        <div style={{
          display: 'flex',
          gap: 16,
          marginBottom: 16,
          fontSize: 12,
          color: COLORS.lightGray,
        }}>
          <span>⭐ {selectedItem.rating}</span>
          <span>⏱️ {selectedItem.time} min</span>
          <span>🔥 {selectedItem.calories} cal</span>
        </div>

        <div style={{
          color: COLORS.gray,
          fontSize: 13,
          lineHeight: 1.6,
          marginBottom: 16,
        }}>
          {selectedItem.description}
        </div>

        {/* Size - Only for Kebab and Wraps */}
        {(selectedItem.cat === 'Kebab' || selectedItem.cat === 'Wraps') && (
          <div style={{ marginBottom: 16 }}>
            <div style={{
              fontSize: 12,
              fontWeight: 900,
              color: COLORS.text,
              textTransform: 'uppercase',
              marginBottom: 8,
            }}>
              Choose Size
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {['L', 'M', 'S'].map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  style={{
                    flex: 1,
                    padding: '10px',
                    border: `1.5px solid ${COLORS.orange}`,
                    backgroundColor: size === s ? `${COLORS.orange}20` : 'transparent',
                    color: COLORS.text,
                    borderRadius: 8,
                    fontWeight: 'bold',
                    cursor: 'pointer',
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Toppings - Only for Kebab and Wraps */}
        {(selectedItem.cat === 'Kebab' || selectedItem.cat === 'Wraps') && (
          <div style={{ marginBottom: 16 }}>
            <div style={{
              fontSize: 12,
              fontWeight: 900,
              color: COLORS.text,
              textTransform: 'uppercase',
              marginBottom: 8,
            }}>
              Toppings
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {toppingOptions.map((t) => (
                <label
                  key={t.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '8px 12px',
                    border: `1px solid ${COLORS.orange}`,
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontSize: 12,
                  }}
                >
                  <input
                    type="checkbox"
                    checked={toppings.includes(t.name)}
                    onChange={() => toggleTopping(t.name)}
                    style={{
                      marginRight: 6,
                      cursor: 'pointer',
                      accentColor: COLORS.orange,
                    }}
                  />
                  {t.name} (+€{t.price.toFixed(2)})
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Sauce - Only for Kebab and Wraps */}
        {(selectedItem.cat === 'Kebab' || selectedItem.cat === 'Wraps') && (
          <div style={{ marginBottom: 16 }}>
            <div style={{
              fontSize: 12,
              fontWeight: 900,
              color: COLORS.text,
              textTransform: 'uppercase',
              marginBottom: 8,
            }}>
              Sauce
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {['Garlic', 'Spicy', 'Yogurt'].map((s) => (
                <label
                  key={s}
                  style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '8px',
                    border: `1px solid ${COLORS.orange}`,
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontSize: 12,
                  }}
                >
                  <input
                    type="radio"
                    name="sauce"
                    value={s}
                    checked={sauce === s}
                    onChange={() => setSauce(s)}
                    style={{
                      marginRight: 6,
                      cursor: 'pointer',
                      accentColor: COLORS.orange,
                    }}
                  />
                  {s}
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Nutrition */}
        <div
          onClick={() => setNutritionOpen(!nutritionOpen)}
          style={{
            border: `1px solid ${COLORS.gray}`,
            borderRadius: 8,
            padding: 12,
            marginBottom: 16,
            cursor: 'pointer',
          }}
        >
          <div style={{
            fontSize: 12,
            fontWeight: 'bold',
            color: COLORS.text,
            display: 'flex',
            justifyContent: 'space-between',
            textTransform: 'uppercase',
          }}>
            Nutrition Facts
            <span>{nutritionOpen ? '▼' : '▶'}</span>
          </div>
          {nutritionOpen && (
            <div style={{
              marginTop: 12,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 8,
              fontSize: 12,
              color: COLORS.lightGray,
            }}>
              <div>Calories: {selectedItem.calories}</div>
              <div>Protein: {selectedItem.protein}g</div>
              <div>Fat: {selectedItem.fat}g</div>
              <div>Carbs: {selectedItem.carbs}g</div>
            </div>
          )}
        </div>

        {/* People Also Ordered */}
        <div style={{ marginBottom: 16 }}>
          <div style={{
            fontSize: 12,
            fontWeight: 900,
            color: COLORS.text,
            textTransform: 'uppercase',
            marginBottom: 8,
          }}>
            People Also Ordered
          </div>
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
            {suggestedItems.map((item) => (
              <div
                key={item.id}
                style={{
                  minWidth: 100,
                  textAlign: 'center',
                  padding: 8,
                  border: `1px solid ${COLORS.gray}`,
                  borderRadius: 8,
                }}
              >
                <img src={item.img} alt={item.name} style={{
                  width: '100%',
                  height: 60,
                  objectFit: 'cover',
                  borderRadius: 6,
                  marginBottom: 6,
                }} />
                <div style={{
                  fontSize: 10,
                  color: COLORS.text,
                  fontWeight: 'bold',
                }}>
                  {item.name}
                </div>
                <button
                  onClick={() => {
                    const existing = cart.find(c => c.id === item.id);
                    if (existing) {
                      setCart(cart.map(c =>
                        c.id === item.id ? { ...c, qty: c.qty + 1 } : c
                      ) as CartItem[]);
                    } else {
                      setCart([...cart, { ...item, qty: 1, size: 'L', toppings: [], sauce: 'Garlic' } as CartItem]);
                    }
                  }}
                  style={{
                    marginTop: 4,
                    backgroundColor: COLORS.orange,
                    color: COLORS.bg,
                    border: 'none',
                    padding: '4px 8px',
                    borderRadius: 4,
                    fontSize: 10,
                    fontWeight: 'bold',
                    cursor: 'pointer',
                  }}
                >
                  +€{item.price.toFixed(2)}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div style={{
          marginBottom: 16,
          padding: 12,
          backgroundColor: COLORS.cardBg,
          borderRadius: 8,
        }}>
          <div style={{
            fontSize: 12,
            fontWeight: 'bold',
            color: COLORS.text,
            marginBottom: 8,
          }}>
            ⭐ {selectedItem.rating} ({selectedItem.reviewCount} reviews)
          </div>
          <div style={{
            fontSize: 11,
            color: COLORS.gray,
            lineHeight: 1.6,
          }}>
            {selectedItem.reviews.map((review, idx) => (
              <div key={idx} style={{ marginBottom: 6 }}>
                "{review.text}" - {review.author}
              </div>
            ))}
          </div>
        </div>

        {/* Quantity */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          marginBottom: 16,
        }}>
          <button
            onClick={() => setQty(Math.max(1, qty - 1))}
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              backgroundColor: COLORS.orange,
              color: COLORS.bg,
              border: 'none',
              fontWeight: 'bold',
              fontSize: 18,
              cursor: 'pointer',
            }}
          >
            −
          </button>
          <div style={{
            flex: 1,
            textAlign: 'center',
            fontSize: 14,
            fontWeight: 'bold',
            color: COLORS.text,
          }}>
            {qty}
          </div>
          <button
            onClick={() => setQty(qty + 1)}
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              backgroundColor: COLORS.orange,
              color: COLORS.bg,
              border: 'none',
              fontWeight: 'bold',
              fontSize: 18,
              cursor: 'pointer',
            }}
          >
            +
          </button>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={addToCart}
          style={{
            width: '100%',
            padding: '14px',
            background: COLORS.gradient,
            color: COLORS.text,
            border: 'none',
            borderRadius: 8,
            fontWeight: 900,
            fontSize: 14,
            cursor: 'pointer',
            boxShadow: '0 6px 24px rgba(230,57,70,0.45)',
            textTransform: 'uppercase',
          }}
        >
          ADD TO CART — €{totalPrice.toFixed(2)}
        </button>
      </div>
    </div>
  );
}
