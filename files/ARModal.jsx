import React, { useEffect, useRef } from 'react';

const ARModal = ({ dish, onClose }) => {
  const overlayRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const handleOverlayClick = e => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(0,0,0,0.92)',
        backdropFilter: 'blur(12px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 20,
        animation: 'fadeIn 0.25s ease',
      }}
    >
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid rgba(245,200,66,0.2)',
        borderRadius: 24,
        width: '100%', maxWidth: 640,
        overflow: 'hidden',
        boxShadow: '0 40px 100px rgba(0,0,0,0.8), 0 0 60px rgba(245,200,66,0.08)',
        animation: 'scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}>
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid rgba(245,200,66,0.1)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          background: 'linear-gradient(90deg, rgba(245,200,66,0.05), transparent)',
        }}>
          <div>
            <div style={{
              fontSize: 10, letterSpacing: 3, textTransform: 'uppercase',
              color: 'var(--gold)', marginBottom: 4, fontWeight: 600,
            }}>
              ✦ AR Тәжірибесі
            </div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 22, fontWeight: 700, color: 'var(--text-primary)',
            }}>
              {dish.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            style={{
              width: 40, height: 40, borderRadius: '50%',
              border: '1px solid rgba(245,200,66,0.2)',
              background: 'rgba(245,200,66,0.05)',
              cursor: 'pointer', color: 'var(--text-secondary)',
              fontSize: 18, transition: 'var(--transition)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(245,200,66,0.15)';
              e.currentTarget.style.color = 'var(--gold)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(245,200,66,0.05)';
              e.currentTarget.style.color = 'var(--text-secondary)';
            }}
          >
            ✕
          </button>
        </div>

        {/* Model Viewer */}
        <div style={{ position: 'relative', background: '#0d0d0d' }}>
          <model-viewer
            src={dish.glbModel}
            alt={dish.name}
            ar
            ar-modes="webxr scene-viewer quick-look"
            camera-controls
            auto-rotate
            auto-rotate-delay="0"
            rotation-per-second="30deg"
            shadow-intensity="1"
            exposure="0.8"
            style={{
              width: '100%',
              height: 380,
              background: 'transparent',
              '--progress-bar-color': 'var(--gold)',
              '--progress-bar-height': '3px',
            }}
          >
            {/* AR Button inside model-viewer */}
            <button
              slot="ar-button"
              style={{
                position: 'absolute',
                bottom: 16, right: 16,
                background: 'linear-gradient(135deg, var(--gold), var(--gold-dark))',
                border: 'none', cursor: 'pointer',
                padding: '10px 20px', borderRadius: 30,
                fontSize: 12, fontWeight: 700,
                letterSpacing: 1, textTransform: 'uppercase',
                color: '#000',
                display: 'flex', alignItems: 'center', gap: 6,
                boxShadow: '0 4px 20px rgba(245,200,66,0.4)',
                fontFamily: 'var(--font-body)',
              }}
            >
              📱 AR-да көру
            </button>
          </model-viewer>

          {/* Overlay info */}
          <div style={{
            position: 'absolute', top: 16, left: 16,
            background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
            border: '1px solid rgba(245,200,66,0.15)',
            borderRadius: 12, padding: '8px 14px',
            fontSize: 11, color: 'var(--text-secondary)', letterSpacing: 1,
          }}>
            🖱️ Бұру · 🤏 Масштабтау
          </div>
        </div>

        {/* Dish info */}
        <div style={{ padding: '20px 24px' }}>
          <p style={{
            color: 'var(--text-secondary)', fontSize: 14,
            lineHeight: 1.7, marginBottom: 20,
          }}>
            {dish.description}
          </p>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            flexWrap: 'wrap', gap: 12,
          }}>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: 28, fontWeight: 700,
              color: 'var(--gold)',
            }}>
              {dish.price.toLocaleString()} ₸
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <span style={{
                padding: '6px 14px', borderRadius: 20,
                border: '1px solid rgba(245,200,66,0.2)',
                fontSize: 12, color: 'var(--text-secondary)',
              }}>
                ⚖️ {dish.weight}
              </span>
              <span style={{
                padding: '6px 14px', borderRadius: 20,
                border: '1px solid rgba(245,200,66,0.2)',
                fontSize: 12, color: 'var(--text-secondary)',
              }}>
                🔥 {dish.calories} ккал
              </span>
            </div>
          </div>

          {/* AR Instructions */}
          <div style={{
            marginTop: 20,
            padding: '14px 18px',
            background: 'rgba(245,200,66,0.04)',
            border: '1px solid rgba(245,200,66,0.1)',
            borderRadius: 12,
          }}>
            <p style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: 1, marginBottom: 8, fontWeight: 600 }}>
              📱 AR НҰСҚАУЛЫҚ
            </p>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Телефоныңыздан «AR-да көру» батырмасын басыңыз. Тағамды нақты өлшемінде үстеліңізде немесе еденде бейнелей аласыз.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ARModal;
