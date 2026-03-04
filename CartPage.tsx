import { useState } from 'react';
import { COLORS } from '../config/theme';

interface CartItem {
  id: number;
  name: string;
  price: number;
  img: string;
  qty: number;
  size?: string;
  toppings?: string[];
  [key: string]: any;
}

interface CartPageProps {
  cart: CartItem[];
  setCart: (cart: CartItem[]) => void;
  setPage: (page: string) => void;
}

export function CartPage({ cart, setCart, setPage }: CartPageProps) {
  const [tip, setTip] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('Card');
  const [promoCode, setPromoCode] = useState('');
  const [savedOrder, setSavedOrder] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + (item.price + (item.toppings?.length || 0) * 0.75) * item.qty, 0);
  const tax = subtotal * 0.1;
  const deliveryFee = subtotal >= 25 ? 0 : 2.5;
  const total = subtotal + tax + deliveryFee + tip;

  const updateQty = (id: number, qty: number) => {
    if (qty <= 0) {
      setCart(cart.filter(item => item.id !== id));
    } else {
      setCart(cart.map(item => item.id === id ? { ...item, qty } : item));
    }
  };

  const removeItem = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const upsellTarget = 25;
  const amountToUpsell = Math.max(0, upsellTarget - subtotal);

  return (
    <div style={{ paddingBottom: 100 }}>
      {/* Header */}
      <div style={{
        padding: '20px 16px',
        textAlign: 'center',
        borderBottom: `1px solid ${COLORS.orange}`,
      }}>
        <div style={{
          fontSize: 26,
          fontWeight: 900,
          color: COLORS.orange,
          fontFamily: 'Georgia, serif',
          fontStyle: 'italic',
        }}>
          Your Order
        </div>
      </div>

      {/* Cart Items */}
      {cart.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '40px 16px',
          color: COLORS.gray,
        }}>
          <div style={{ fontSize: 16, marginBottom: 8 }}>Cart is empty</div>
          <button
            onClick={() => setPage('menu')}
            style={{
              backgroundColor: COLORS.orange,
              color: COLORS.bg,
              border: 'none',
              padding: '10px 20px',
              borderRadius: 8,
              fontWeight: 'bold',
              cursor: 'pointer',
              marginTop: 16,
            }}
          >
            Start Ordering
          </button>
        </div>
      ) : (
        <>
          <div style={{ padding: '16px' }}>
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  gap: 12,
                  padding: 12,
                  marginBottom: 12,
                  border: `1.5px solid ${COLORS.orange}`,
                  borderRadius: 12,
                  boxShadow: `0 0 12px rgba(255,107,53,0.35)`,
                  backgroundColor: COLORS.cardBg,
                }}
              >
                <img src={item.img} alt={item.name} style={{
                  width: 80,
                  height: 80,
                  objectFit: 'cover',
                  borderRadius: 8,
                }} />
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontSize: 13,
                    fontWeight: 'bold',
                    color: COLORS.text,
                  }}>
                    {item.name}
                  </div>
                  <div style={{
                    fontSize: 11,
                    color: COLORS.gray,
                    marginTop: 4,
                  }}>
                    {item.size ? `Size: ${item.size}` : ''}
                    {item.toppings?.length > 0 ? ` • +${item.toppings.length}` : ''}
                  </div>
                  <div style={{
                    fontSize: 13,
                    fontWeight: 'bold',
                    color: COLORS.orange,
                    marginTop: 4,
                  }}>
                    €{((item.price + (item.toppings?.length || 0) * 0.75) * item.qty).toFixed(2)}
                  </div>
                </div>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: 4,
                }}>
                  <button
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    style={{
                      width: 28,
                      height: 28,
                      backgroundColor: COLORS.orange,
                      color: COLORS.bg,
                      border: 'none',
                      borderRadius: 4,
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      fontSize: 14,
                    }}
                  >
                    +
                  </button>
                  <div style={{
                    color: COLORS.text,
                    fontWeight: 'bold',
                    width: 28,
                    textAlign: 'center',
                  }}>
                    {item.qty}
                  </div>
                  <button
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    style={{
                      width: 28,
                      height: 28,
                      backgroundColor: COLORS.orange,
                      color: COLORS.bg,
                      border: 'none',
                      borderRadius: 4,
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      fontSize: 14,
                    }}
                  >
                    −
                  </button>
                  <button
                    onClick={() => removeItem(item.id)}
                    style={{
                      fontSize: 20,
                      background: 'none',
                      border: 'none',
                      color: COLORS.red,
                      cursor: 'pointer',
                      marginTop: 4,
                    }}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Upsell Banner */}
          {amountToUpsell > 0 && (
            <div style={{
              margin: '0 16px 16px',
              padding: 12,
              backgroundColor: COLORS.cardBg,
              borderRadius: 8,
              border: `1px solid ${COLORS.orange}`,
            }}>
              <div style={{
                fontSize: 12,
                fontWeight: 'bold',
                color: COLORS.text,
                marginBottom: 8,
              }}>
                Add €{amountToUpsell.toFixed(2)} more for FREE delivery! 🎉
              </div>
              <div style={{
                height: 6,
                backgroundColor: COLORS.gray,
                borderRadius: 3,
                overflow: 'hidden',
              }}>
                <div
                  style={{
                    height: '100%',
                    background: COLORS.gradient,
                    width: `${((subtotal / upsellTarget) * 100).toFixed(0)}%`,
                  }}
                />
              </div>
            </div>
          )}

          {/* Promo Code */}
          <div style={{
            padding: '0 16px 16px',
            display: 'flex',
            gap: 8,
          }}>
            <input
              type="text"
              placeholder="Promo code"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              style={{
                flex: 1,
                padding: '10px 12px',
                borderRadius: 8,
                border: `1px solid ${COLORS.orange}`,
                backgroundColor: COLORS.cardBg,
                color: COLORS.text,
                outline: 'none',
                fontSize: 12,
              }}
            />
            <button
              style={{
                backgroundColor: COLORS.orange,
                color: COLORS.bg,
                border: 'none',
                padding: '10px 16px',
                borderRadius: 8,
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: 12,
              }}
            >
              APPLY
            </button>
          </div>

          {/* Tip Selector */}
          <div style={{ padding: '0 16px 16px' }}>
            <div style={{
              fontSize: 12,
              fontWeight: 900,
              color: COLORS.text,
              textTransform: 'uppercase',
              marginBottom: 8,
            }}>
              Tip your driver
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {[1, 2, 3, null].map((tipAmount) => (
                <button
                  key={tipAmount}
                  onClick={() => setTip(tipAmount || 0)}
                  style={{
                    flex: 1,
                    padding: '10px 8px',
                    borderRadius: 8,
                    border: tip === (tipAmount || 0) ? `2px solid ${COLORS.orange}` : 'none',
                    backgroundColor: tip === (tipAmount || 0) ? COLORS.cardBg : COLORS.cardBg,
                    color: COLORS.text,
                    fontWeight: 'bold',
                    fontSize: 12,
                    cursor: 'pointer',
                  }}
                >
                  {tipAmount ? `€${tipAmount}` : 'Custom'}
                </button>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div style={{
            padding: '16px',
            borderTop: `1px solid ${COLORS.gray}`,
            borderBottom: `1px solid ${COLORS.gray}`,
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 8,
              fontSize: 12,
              color: COLORS.lightGray,
            }}>
              <span>Subtotal</span>
              <span>€{subtotal.toFixed(2)}</span>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 8,
              fontSize: 12,
              color: COLORS.lightGray,
            }}>
              <span>Tax (10%)</span>
              <span>€{tax.toFixed(2)}</span>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 12,
              fontSize: 12,
              color: COLORS.lightGray,
            }}>
              <span>Delivery Fee</span>
              <span>{deliveryFee === 0 ? 'FREE' : `€${deliveryFee.toFixed(2)}`}</span>
            </div>
            {tip > 0 && (
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 12,
                fontSize: 12,
                color: COLORS.lightGray,
              }}>
                <span>Tip</span>
                <span>€{tip.toFixed(2)}</span>
              </div>
            )}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              paddingTop: 12,
              fontSize: 14,
              fontWeight: 900,
              color: COLORS.orange,
            }}>
              <span>TOTAL</span>
              <span>€{total.toFixed(2)}</span>
            </div>
          </div>

          {/* Payment Method */}
          <div style={{ padding: '16px' }}>
            <div style={{
              fontSize: 12,
              fontWeight: 900,
              color: COLORS.text,
              textTransform: 'uppercase',
              marginBottom: 8,
            }}>
              Payment Method
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { id: 'apple', label: '🍎 Apple Pay', icon: '' },
                { id: 'card', label: '💳 Card •4242', icon: '💳' },
                { id: 'cash', label: '💵 Cash', icon: '💵' },
              ].map((method) => (
                <div
                  key={method.id}
                  onClick={() => setPaymentMethod(method.id)}
                  style={{
                    padding: 12,
                    border: `1.5px solid ${paymentMethod === method.id ? COLORS.orange : COLORS.gray}`,
                    borderRadius: 8,
                    backgroundColor: COLORS.cardBg,
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    color: COLORS.text,
                    fontSize: 12,
                  }}
                >
                  {method.label}
                </div>
              ))}
            </div>
          </div>

          {/* Delivery Details */}
          <div style={{
            margin: '0 16px 16px',
            padding: 12,
            border: `1.5px solid ${COLORS.orange}`,
            borderRadius: 12,
            boxShadow: `0 0 12px rgba(255,107,53,0.35)`,
            backgroundColor: COLORS.cardBg,
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <div>
                <div style={{
                  fontSize: 12,
                  fontWeight: 'bold',
                  color: COLORS.text,
                }}>
                  📍 Via Roma 42, Milano
                </div>
                <div style={{
                  fontSize: 11,
                  color: COLORS.gray,
                  marginTop: 4,
                }}>
                  Estimated: 25-35 min
                </div>
              </div>
              <span style={{ fontSize: 16 }}>›</span>
            </div>
          </div>

          {/* Place Order Button */}
          <div style={{ padding: '0 16px 16px' }}>
            <button
              onClick={() => {
                setCart([]);
                alert('Order placed! Thank you for your order! 🎉');
                setPage('home');
              }}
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
              PLACE ORDER — €{total.toFixed(2)}
            </button>
          </div>

          {/* Save Order */}
          <div style={{
            padding: '0 16px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}>
            <input
              type="checkbox"
              checked={savedOrder}
              onChange={() => setSavedOrder(!savedOrder)}
              style={{
                accentColor: COLORS.orange,
                cursor: 'pointer',
              }}
            />
            <label style={{
              fontSize: 12,
              color: COLORS.lightGray,
              cursor: 'pointer',
            }}>
              Save as favorite order
            </label>
          </div>
        </>
      )}
    </div>
  );
}
