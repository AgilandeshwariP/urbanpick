import React from 'react';
import { useNavigate } from 'react-router-dom';

function Cart({ data, cartItems }) {
    const navigate = useNavigate();

    let cartList = [];
    data?.categories?.forEach(cat => {
        cat.sub_categories?.forEach(sub => {
            sub.products?.forEach(p => {
                if (cartItems.includes(p.id)) {
                    cartList.push(p);
                }
            });
        });
    });

    return (
        <div className="container py-5">
            <h2 className="fw-bold mb-4">Your Shopping Cart ({cartList.length})</h2>

            {cartList.length === 0 ? (
                <div className="text-center py-5">
                    <h4>Your cart is empty!</h4>
                    <button className="btn btn-primary mt-3" onClick={() => navigate('/')}>Shop Now</button>
                </div>
            ) : (
                <div className="row">
                    <div className="col-md-8">
                        {cartList.map((item) => (
                            <div key={item.id} className="card mb-3 p-3 shadow-sm border-0">
                                <div className="row g-0 align-items-center">
                                    <div className="col-md-3">
                                        <img src={item.image} alt={item.name} className="img-fluid rounded" style={{ maxHeight: '100px' }} />
                                    </div>
                                    <div className="col-md-6">
                                        <h5 className="fw-bold">{item.name}</h5>
                                        <p className="text-muted">₹{item.price}</p>
                                    </div>
                                    <div className="col-md-3 text-end">
                                        <button className="btn btn-sm btn-outline-danger">Remove</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    <div className="col-md-4">
                        <div className="card p-4 shadow-sm border-0" style={{ backgroundColor: '#f8f9fa' }}>
                            <h4 className="fw-bold">Order Summary</h4>
                            <hr />
                            <div className="d-flex justify-content-between mb-2">
                                <span>Total Items:</span>
                                <span>{cartList.length}</span>
                            </div>
                            <div className="d-flex justify-content-between fw-bold fs-5">
                                <span>Total Amount:</span>
                                <span>₹{cartList.reduce((acc, item) => acc + item.price, 0)}</span>
                            </div>
                            <button className="btn btn-primary w-100 mt-4 fw-bold py-2">Checkout</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Cart;