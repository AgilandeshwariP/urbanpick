import React, { useState, useEffect } from 'react'; 
import { useParams, useNavigate } from 'react-router-dom';

function ProductDescription({ data, onAddToCart, cartItems }) {
    const { id } = useParams();
    const navigate = useNavigate();

    const [selectedSize, setSelectedSize] = useState(null);

    const productId = parseInt(id);


    let selectedProduct = null;
    data?.categories?.forEach(cat => {
        cat.sub_categories?.forEach(sub => {
            const foundProduct = sub.products?.find(p => p.id === productId);
            if (foundProduct) {
                selectedProduct = foundProduct;
            }
        });
    });

    
    const isAdded = cartItems.includes(productId);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (!selectedProduct) {
        return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Product Not Found</h2>;
    }

    return (
        
        <div className="container-fluid" style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', fontFamily: "'Segoe UI', Roboto, sans-serif" }}>

            <button
                onClick={() => navigate(-1)}
                style={{ marginBottom: '30px', padding: '8px 16px', cursor: 'pointer', border: '1px solid #3643BA', backgroundColor: 'white', borderRadius: '4px', fontWeight: '600', color: '#3643BA' }}
            >
                &larr; Back to Shopping
            </button>

    
            <div className="row g-4 g-lg-5">

                {/* 🚀 Image Section (Mobile: 100%, Laptop: 50%) */}
                <div className="col-12 col-lg-6">
                    <div style={{ backgroundColor: '#f4f6f8', padding: '30px', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                        <img src={selectedProduct.image} alt={selectedProduct.name} style={{ maxWidth: '100%', maxHeight: '450px', objectFit: 'contain' }} />
                    </div>
                </div>

                {/* 🚀 Details Section (Mobile: 100%, Laptop: 50%) */}
                <div className="col-12 col-lg-6">
                    <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '10px', color: '#222' }}>{selectedProduct.name}</h2>

                    {/* Price & Offers */}
                    <div style={{ display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '25px', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '30px', fontWeight: 'bold', color: '#111' }}>₹{selectedProduct.price}</span>
                        {selectedProduct.old_price && <span style={{ textDecoration: 'line-through', color: '#888', fontSize: '18px' }}>₹{selectedProduct.old_price}</span>}
                        {selectedProduct.discount && <span style={{ backgroundColor: '#ff4747', color: '#fff', padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold', fontSize: '14px' }}>{selectedProduct.discount}</span>}
                    </div>

                    {/* Size Selection */}
                    {selectedProduct.size && selectedProduct.size.length > 0 && (
                        <div style={{ marginBottom: '30px' }}>
                            <h6 style={{ fontWeight: 'bold', marginBottom: '15px' }}>Select Size</h6>
                            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                {selectedProduct.size.map((size, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedSize(size)} 
                                        style={{
                                            width: '45px', height: '45px', borderRadius: '50%',
                                            border: selectedSize === size ? '2px solid #3643BA' : '1px solid #ddd', 
                                            backgroundColor: selectedSize === size ? '#e8ebfb' : 'white', 
                                            color: selectedSize === size ? '#3643BA' : '#333', 
                                            cursor: 'pointer', fontWeight: '600',
                                            transition: 'all 0.2s ease' 
                                        }}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <p style={{ lineHeight: '1.6', color: '#555', marginBottom: '30px', fontSize: '16px' }}>
                        {selectedProduct.description || "High quality product from UrbanPick."}
                    </p>

                    <div style={{ backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #eaeaea' }}>
                        <p style={{ margin: '0 0 10px 0', fontWeight: 'bold', color: '#333' }}>🚚 Delivery Options</p>
                        <p style={{ margin: '0 0 15px 0', color: '#555', fontSize: '14px' }}>{selectedProduct.delivery_info || "Free delivery by next week"}</p>
                        <p style={{ margin: '0 0 10px 0', fontWeight: 'bold', color: '#333' }}>🛡️ Services</p>
                        <ul style={{ paddingLeft: '20px', color: '#555', fontSize: '14px', margin: 0 }}>
                            {selectedProduct.service?.map((s, i) => <li key={i} style={{ marginBottom: '5px' }}>{s}</li>)}
                        </ul>
                    </div>

                    <div className="d-flex gap-2">
                        <button className="btn btn-outline-secondary d-flex align-items-center justify-content-center"
                            onClick={(e) => {
                                e.stopPropagation();
                                navigate('/signin');
                            }}
                            style={{ width: '40px', height: '40px' }}> ♡ </button>

                        <button
                            className="btn text-white fw-bold flex-grow-1"
                            onClick={(e) => {
                                e.stopPropagation();
                                
                                if (selectedProduct.size && selectedProduct.size.length > 0 && !selectedSize) {
                                    alert("Please select a size before adding to cart!");
                                    return; 
                                }

                                if (!isAdded) {
                                    onAddToCart(selectedProduct.id);
                                }
                            }}
                            disabled={isAdded}
                            style={{
                                backgroundColor: isAdded ? '#6fc27c' : '#3643BA', 
                                borderColor: isAdded ? '#6fc27c' : '#3643BA',
                                height: '40px',
                                fontSize: '15px',
                                cursor: isAdded ? 'default' : 'pointer'
                            }}
                        >
                            {isAdded ? "✓ Added" : "Add to Cart"}
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default ProductDescription;