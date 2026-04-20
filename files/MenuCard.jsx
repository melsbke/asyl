import React, { useState, useRef } from 'react';

const MenuCard = ({ dish, onARClick, index }) => {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);

  const handleMouseMove = e => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
    cardRef.current.style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      style={{
        background: 'var(--bg-card)',
        border: `1px solid ${hovered ? 'rgba(245,200,66,0.3)' : 'rgba(245,200,66,0.08)'}`,
        borderRadius: 20,
        padding: 28,
        position: 'relative', overflow: 'hidden',
        transition: 'border-color 0.35s ease, box-shadow 0.35s ease',
        boxShadow: hovered
          ? '0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(245,200,66,0.08)'
          : 'var(--shadow-card)',
        cursor: 'default',
        animationDelay: `${index * 0.08}s`,
        animation: 'fadeInUp 0.6s ease both',
        willChange: 'transform',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Glow effect */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(245,200,66,0.04), transparent)',
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.35s ease',
        pointerEvents: 'none',
      }} />

      {/* Popular badge */}
      {dish.popular && (
        <div style={{
          position: 'absolute', top: 20, right: 20,
          background: 'linear-gradient(135deg, var(--gold), var(--gold-dark))',
          borderRadius: 20, padding: '4px 12px',
          fontSize: 10, fontWeight: 700,
          letterSpacing: 1.5, textTransform: 'uppercase',
          color: '#000',
        }}>
          ★ Танымал
        </div>
      )}

      {/* Spicy badge */}
      {dish.spicy && (
        <div style={{
          position: 'absolute', top: dish.popular ? 52 : 20, right: 20,
          background: 'rgba(224,82,82,0.15)',
          border: '1px solid rgba(224,82,82,0.3)',
          borderRadius: 20, padding: '4px 12px',
          fontSize: 10, fontWeight: 600,
          color: 'var(--red)',
        }}>
          🌶 Ащы
        </div>
      )}

      {/* Name */}
      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 22, fontWeight: 700,
        color: 'var(--text-primary)',
        marginBottom: 10, paddingRight: 80,
        lineHeight: 1.2,
        transition: 'color 0.25s',
        color: hovered ? 'var(--gold-light)' : 'var(--text-primary)',
      }}>
        {dish.name}
      </h3>

      {/* Description */}
      <p style={{
        fontSize: 13, color: 'var(--text-secondary)',
        lineHeight: 1.65, marginBottom: 20,
        display: '-webkit-box',
        WebkitLineClamp: 3,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
      }}>
        {dish.description}
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 20 }}>
        {dish.tags.map(tag => (
          <span key={tag} style={{
            padding: '4px 10px', borderRadius: 20,
            border: '1px solid rgba(245,200,66,0.15)',
            fontSize: 10, color: 'var(--text-muted)',
            letterSpacing: 0.5, fontWeight: 500,
          }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Separator */}
      <div style={{
        height: 1,
        background: 'linear-gradient(90deg, rgba(245,200,66,0.15), transparent)',
        marginBottom: 20,
      }} />

      {/* Footer */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: 24, fontWeight: 700,
            color: 'var(--gold)',
            lineHeight: 1,
          }}>
            {dish.price.toLocaleString()} ₸
          </div>
          <div style={{
            fontSize: 11, color: 'var(--text-muted)', marginTop: 4,
          }}>
            {dish.weight} · {dish.calories} ккал
          </div>
        </div>

        {/* AR Button */}
        <button
          onClick={() => onARClick(dish)}
          style={{
            background: hovered
              ? 'linear-gradient(135deg, var(--gold), var(--gold-dark))'
              : 'rgba(245,200,66,0.08)',
            border: `1px solid ${hovered ? 'transparent' : 'rgba(245,200,66,0.25)'}`,
            cursor: 'pointer',
            padding: '10px 18px', borderRadius: 30,
            fontSize: 11, fontWeight: 700,
            letterSpacing: 1.5, textTransform: 'uppercase',
            color: hovered ? '#000' : 'var(--gold)',
            fontFamily: 'var(--font-body)',
            transition: 'var(--transition)',
            display: 'flex', alignItems: 'center', gap: 6,
            whiteSpace: 'nowrap',
            boxShadow: hovered ? '0 6px 20px rgba(245,200,66,0.35)' : 'none',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          <span style={{ fontSize: 14 }}>⟐</span>
          AR-мен көр
        </button>
      </div>
    </div>
  );
};

export default MenuCard;
