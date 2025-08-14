import React from 'react';

const Celebration: React.FC = () => {
    const particles = Array.from({ length: 20 });
    const colors = ['#FFD700', '#FF69B4', '#32CD32', '#1E90FF', '#FF4500', '#9400D3'];

    return (
        <div className="absolute inset-0 pointer-events-none z-10">
            {particles.map((_, i) => {
                const style = {
                    '--tx': `${(Math.random() - 0.5) * 500}px`,
                    '--ty': `${(Math.random() - 0.5) * 500}px`,
                    '--scale': `${0.5 + Math.random() * 1}`,
                    '--duration': `${0.6 + Math.random() * 0.4}s`,
                    '--delay': `${Math.random() * 0.2}s`,
                    '--bg': colors[Math.floor(Math.random() * colors.length)],
                } as React.CSSProperties;

                return <div key={i} className="particle" style={style}></div>;
            })}
        </div>
    );
};

export default Celebration;
