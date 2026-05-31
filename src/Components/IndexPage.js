import React from 'react'; 
import { useNavigate } from 'react-router-dom'; 

function IndexPage({ product, onAddToCart, cartItems }) {
    const navigate = useNavigate();
    
    const isAdded = cartItems?.includes(product.id); 

    return (
        <div className="col-12 col-md-6 col-lg-3 mb-4">
            <div className="card h-100 border-0 shadow-sm p-2"
                onClick={() => navigate(`/product/${product.id}`)}
                style={{ cursor: 'pointer', borderRadius: '8px' }}>

                {/* 1. Discount Badge */}
                {product.discount && (
                    <div className="badge position-absolute m-2 top-0 start-0 z-1" style={{ backgroundColor: '#ff4747' }}>
                        {product.discount}
                    </div>
                )}

                {/* 2. Image Section with Zoom */}
                <div className="d-flex align-items-center justify-content-center p-3" style={{ height: '220px' }}>
                    <img src={product.image} alt={product.name} className="img-fluid"
                        style={{ maxHeight: '100%', transition: '0.4s ease' }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'} />
                </div>

                <div className="card-body p-2 d-flex flex-column">
                    <h6 className="fw-bold mb-1">{product.name}</h6>
                    <p className="text-muted small mb-2" style={{ minHeight: '38px', overflow: 'hidden' }}>{product.description}</p>

                    <div className="mt-auto mb-3">
                        <span className="fw-bold fs-5">₹{product.price}</span>
                        {product.old_price && <span className="text-muted text-decoration-line-through ms-2 small">₹{product.old_price}</span>}
                    </div>

                    <div className="d-flex gap-2">
                        {/* Favorite Button */}
                        <button className="btn btn-outline-secondary d-flex align-items-center justify-content-center"
                            onClick={(e) => {
                                e.stopPropagation();
                                navigate('/signin');
                            }}
                            style={{ width: '40px', height: '40px' }}> ♡ </button>

                        {/* Add to Cart Button */}
                        <button
                            className="btn text-white fw-bold flex-grow-1"
                            onClick={(e) => {
                                e.stopPropagation();
                                if (!isAdded) { 
                                    onAddToCart(product.id); 
                                }
                            }}
                            disabled={isAdded} 
                            style={{
                                backgroundColor: isAdded ? '#28a745' : '#3643BA',
                                height: '40px',
                                fontSize: '13px',
                                border: 'none',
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

export default IndexPage;