import { COLORS } from '../config/theme';

interface MenuItem {
  icon: string;
  label: string;
  value: string;
}

export function ProfilePage() {
  const menuItems: MenuItem[] = [
    { icon: '📍', label: 'My Addresses', value: '2 saved' },
    { icon: '💳', label: 'Payment', value: 'Visa •4242' },
    { icon: '📦', label: 'Order History', value: '12 orders' },
    { icon: '❤️', label: 'Favorites', value: '5 items' },
    { icon: '🔔', label: 'Notifications', value: 'On' },
    { icon: '⚙️', label: 'Settings', value: '' },
  ];

  return (
    <div style={{ paddingBottom: 100 }}>
      {/* Avatar Section */}
      <div style={{
        padding: '20px 16px',
        textAlign: 'center',
      }}>
        <div style={{
          width: 80,
          height: 80,
          margin: '0 auto 12px',
          borderRadius: '50%',
          background: COLORS.gradient,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 40,
          fontWeight: 900,
          color: COLORS.text,
          boxShadow: '0 6px 24px rgba(230,57,70,0.45)',
        }}>
          G
        </div>
        <div style={{
          fontSize: 18,
          fontWeight: 900,
          color: COLORS.text,
        }}>
          Guest User
        </div>
        <div style={{
          fontSize: 12,
          color: COLORS.gray,
          marginTop: 4,
        }}>
          user@flamekebab.com
        </div>
      </div>

      {/* Loyalty Section */}
      <div style={{
        margin: '16px',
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
          marginBottom: 12,
        }}>
          🔥 FLAME POINTS
        </div>
        <div style={{
          fontSize: 32,
          fontWeight: 900,
          color: COLORS.orange,
          marginBottom: 12,
        }}>
          240 pts
        </div>
        <div style={{
          height: 6,
          backgroundColor: COLORS.gray,
          borderRadius: 3,
          overflow: 'hidden',
          marginBottom: 8,
        }}>
          <div
            style={{
              height: '100%',
              background: COLORS.gradient,
              width: '60%',
            }}
          />
        </div>
        <div style={{
          fontSize: 11,
          color: COLORS.gray,
          marginBottom: 12,
        }}>
          60 pts to next reward: Free Ayran! 🎯
        </div>
        <div style={{
          display: 'inline-block',
          padding: '4px 12px',
          backgroundColor: COLORS.orange,
          color: COLORS.bg,
          borderRadius: 12,
          fontSize: 11,
          fontWeight: 'bold',
        }}>
          Gold Member ⭐
        </div>
      </div>

      {/* Referral Section */}
      <div style={{
        margin: '0 16px 16px',
        padding: 12,
        backgroundColor: COLORS.cardBg,
        borderRadius: 8,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div>
          <div style={{
            fontSize: 12,
            fontWeight: 'bold',
            color: COLORS.text,
          }}>
            Invite friends, get €5 off!
          </div>
          <div style={{
            fontSize: 11,
            color: COLORS.gray,
            marginTop: 4,
            fontFamily: 'monospace',
            fontWeight: 'bold',
          }}>
            FLAME5
          </div>
        </div>
        <button
          style={{
            fontSize: 20,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          📋
        </button>
      </div>

      {/* Menu Items */}
      {menuItems.map((item, idx) => (
        <div
          key={idx}
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: 12,
            margin: '8px 16px',
            backgroundColor: COLORS.cardBg,
            borderRadius: 8,
            fontSize: 12,
            cursor: 'pointer',
          }}
        >
          <div style={{ fontSize: 18, marginRight: 12 }}>{item.icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 'bold', color: COLORS.text }}>
              {item.label}
            </div>
            {item.value && (
              <div style={{ fontSize: 10, color: COLORS.gray, marginTop: 2 }}>
                {item.value}
              </div>
            )}
          </div>
          <span style={{ fontSize: 16, color: COLORS.gray }}>›</span>
        </div>
      ))}
    </div>
  );
}
