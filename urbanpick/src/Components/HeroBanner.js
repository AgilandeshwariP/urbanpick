import React from 'react';

function HeroBanner() {
    return (
        <div style={{ width: '100%', overflow: 'hidden' }}>
            <img 
                src="/hero-banner.png" alt="Offers Banner" style={{ width: '100%', height: 'auto', display: 'block', cursor: 'pointer' 
                }} 
            />
        </div>
    );
}

export default HeroBanner;