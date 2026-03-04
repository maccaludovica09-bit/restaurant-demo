import { COLORS } from '../config/theme';

interface NavItem {
  id: string;
  icon: string;
  label: string;
}

interface BottomNavProps {
  page: string;
  setPage: (page: string) => void;
  cartCount: number;
}

export function BottomNav({ page, setPage, cartCount }: BottomNavProps) {
  const navItems: NavItem[] = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'menu', icon: '📋', label: 'Menu' },
    { id: 'cart', icon: '🛒', label: 'Cart' },
    { id: 'profile', icon: '👤', label: 'Profile' },
  ];

  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'center',
      backgroundColor: COLORS.cardBg,
      borderTop: `1px solid ${COLORS.orange}`,
      height: 70,
      maxWidth: 430,
      margin: '0 auto',
      zIndex: 100,
    }}>
      {navItems.map((item) => (
        <div
          key={item.id}
          onClick={() => setPage(item.id)}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            position: 'relative',
            flex: 1,
          }}
        >
          {page === item.id && (
            <div style={{
              position: 'absolute',
              top: -20,
              width: 50,
              height: 50,
              background: `radial-gradient(circle, ${COLORS.orange}40 0%, transparent 70%)`,
              borderRadius: '50%',
            }} />
          )}
          <div style={{
            fontSize: 24,
            marginBottom: 4,
            position: 'relative',
          }}>
            {item.icon}
            {item.id === 'cart' && cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: -8,
                right: -8,
                backgroundColor: COLORS.red,
                color: COLORS.text,
                borderRadius: '50%',
                width: 20,
                height: 20,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 12,
                fontWeight: 'bold',
              }}>
                {cartCount}
              </span>
            )}
          </div>
          {page === item.id && (
            <span style={{
              fontSize: 11,
              color: COLORS.orange,
              fontWeight: 'bold',
            }}>
              {item.label.toUpperCase()}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
