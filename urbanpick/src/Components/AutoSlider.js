import React, { useEffect } from 'react';

function AutoSlider() {

    useEffect(() => {
        const carouselElement = document.querySelector('#productAutoSlider');
        if (carouselElement && window.bootstrap) {
            new window.bootstrap.Carousel(carouselElement, {
                interval: 2500, 
                ride: 'carousel'
            });
        }
    }, []);

    return (
        <div id="productAutoSlider" className="carousel slide my-4" data-bs-ride="carousel">
            <div className="carousel-inner rounded-3">
                
                <div className="carousel-item active">
                    <img src="/Slideimg/slide1.png" className="d-block w-100" alt="Offer 1" style={{ height: '350px', objectFit: 'cover' }} />
                </div>
                
                <div className="carousel-item">
                    <img src="/Slideimg/slide2.png" className="d-block w-100" alt="Offer 2" style={{ height: '350px', objectFit: 'cover' }} />
                </div>
                
                <div className="carousel-item">
                    <img src="/Slideimg/slide3.png" className="d-block w-100" alt="Offer 3" style={{ height: '350px', objectFit: 'cover' }} />
                </div>

            </div>
        </div>
    );
}

export default AutoSlider;