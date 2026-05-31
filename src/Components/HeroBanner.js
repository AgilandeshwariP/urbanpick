import React from 'react';

function HeroBanner() {
    return (
        <div style={{ width: '100%', overflow: 'hidden' }}>
            <img 
                src="\images\hero-banner.png" alt="Hero Banner" style={{ width: '100%', height: 'auto', display: 'block', cursor: 'pointer' 
                }} 
            />
        </div>
    );
}

export default HeroBanner;