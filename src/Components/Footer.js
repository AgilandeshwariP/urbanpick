import React from 'react';

function Footer() {
    return (
        <footer style={{ backgroundColor: '#0b1221', color: 'white', padding: '60px 40px 20px', marginTop: '50px' }}>
            <div className="container-fluid">
                <div className="row">
                    {/* About Section */}
                    <div className="col-12 col-md-3 mb-4">
                        <h5 className="fw-bold mb-4">About UrbanPick</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">Our Story</li>
                            <li className="mb-2">Careers</li>
                            <li className="mb-2">Store Locator</li>
                            <li className="mb-2">Sustainability</li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div className="col-12 col-md-3 mb-4">
                        <h5 className="fw-bold mb-4">Customer Service</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">Contact Us</li>
                            <li className="mb-2">Shipping & Delivery</li>
                            <li className="mb-2">Returns & Exchanges</li>
                            <li className="mb-2">FAQ</li>
                        </ul>
                    </div>

                    {/* Sports */}
                    <div className="col-12 col-md-3 mb-4">
                        <h5 className="fw-bold mb-4">Sports</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">Running</li>
                            <li className="mb-2">Cycling</li>
                            <li className="mb-2">Fitness</li>
                            <li className="mb-2">Team Sports</li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="col-12 col-md-3 mb-4">
                        <h5 className="fw-bold mb-4">Newsletter</h5>
                        <p className="small">Subscribe to get special offers and updates.</p>
                        <div className="d-flex">
                            <input
                                type="email"
                                className="form-control rounded-0 border-0"
                                placeholder="Your email"
                                style={{ backgroundColor: '#1a2436', color: 'white' }}
                            />
                            <button className="btn btn-primary rounded-0 px-3">
                                <i className="bi bi-envelope"></i> 
                            </button>
                        </div>
                    </div>
                </div>

                <hr className="my-5" style={{ borderColor: '#333' }} />

                {/* Bottom Footer */}
                <div className="d-flex flex-wrap justify-content-between align-items-center">
                    <div className="d-flex gap-3 fs-5 mb-3 mb-md-0">
                        <a href="#" style={{ color: 'white' }}>
                            <i className="bi bi-facebook"></i>
                        </a>
                        <a href="#" style={{ color: 'white' }}>
                            <i className="bi bi-twitter-x"></i> 
                        </a>
                        <a href="#" style={{ color: 'white' }}>
                            <i className="bi bi-instagram"></i>
                        </a>
                        <a href="#" style={{ color: 'white' }}>
                            <i className="bi bi-youtube"></i>
                        </a>
                    </div>
                    <div className="text-md-end text-center w-100 w-md-auto">
                        <p className="small mb-1">© 2026 UrbanPick. All rights reserved.</p>
                        <div className="small d-flex gap-3 justify-content-center justify-content-md-end">
                            <span>Privacy Policy</span>
                            <span>Terms of Service</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;