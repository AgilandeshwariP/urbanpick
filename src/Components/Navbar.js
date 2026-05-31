import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function Navbar({ data, searchQuery, setSearchQuery, cartCount, favCount, setSelectedCat, isLoggedIn, setIsLoggedIn }) {
    const [pincode, setPincode] = useState("600001");
    const [locationName, setLocationName] = useState("Chennai, Tamil Nadu");
    const navigate = useNavigate();
    const location = useLocation();
    
    const [showDropdown, setShowDropdown] = useState(false);
    
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const fetchLocation = (code) => {
        if (code.startsWith("600")) {
            setLocationName("Chennai, Tamil Nadu");
        } else {
            setLocationName("Not Found");
        }
    };

    useEffect(() => {
        fetchLocation(pincode);
    }, []);

    const handleLocationClick = () => {
        const userPincode = prompt("Enter your Delivery Pincode:");
        if (userPincode && /^[0-9]{6}$/.test(userPincode)) {
            if (userPincode.startsWith("600")) {
                setPincode(userPincode);
                fetchLocation(userPincode);
            } else {
                alert("Sorry, we currently deliver only in Chennai! (Pincodes starting with 600)");
            }
        } else if (userPincode) {
            alert("Please enter a valid 6-digit pincode (numbers only)!");
        }
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom sticky-top px-3 py-3 shadow-sm">
            
            <style>
                {`
                    @media (max-width: 991px) {
                        .custom-mega-menu {
                            position: static !important;
                            width: 100% !important;
                            box-shadow: none !important;
                            padding: 15px !important;
                            border: 1px solid #eee !important;
                        }
                        .custom-flex-layout {
                            flex-direction: column !important;
                            gap: 20px !important;
                        }
                    }
                    
                    /* Hover effect class added here */
                    .explore-all-btn {
                        color: #3643BA;
                        font-size: 16px;
                        transition: color 0.3s ease;
                    }
                    .explore-all-btn:hover {
                        color: #FF5722 !important; /* Orange color on hover. Neenga venumna vera color maathikalam */
                    }
                `}
            </style>

            <div className="container-fluid">
                
                {/* Logo & Brand */}
                <div className="d-flex align-items-center gap-2" style={{ cursor: 'pointer' }}
                    onClick={() => {
                        if (setSelectedCat) setSelectedCat("");
                        setSearchQuery("");
                        setIsMobileMenuOpen(false); 
                        navigate("/");
                    }} >
                    <img src='/urbanlogo.png' alt='logo' style={{ width: '35px', height: '35px', objectFit: 'contain' }} />
                    <h3 className="m-0 fw-bold d-none d-sm-block" style={{ color: '#3643BA' }}>URBANPICK</h3>
                </div>

                {/* Mobile Cart and Hamburger btn */}
                <div className="d-flex align-items-center d-lg-none gap-3">
                    <span className="position-relative" style={{ cursor: 'pointer', fontSize: '20px' }} onClick={() => { setIsMobileMenuOpen(false); navigate('/cart'); }}>
                        🛒
                        {cartCount > 0 && (
                            <span className="badge rounded-pill position-absolute top-0 start-100 translate-middle" style={{ fontSize: '9px', backgroundColor: '#3643BA' }}>
                                {cartCount}
                            </span>
                        )}
                    </span>
                    
                    {/* Hamburger Menu*/}
                    <button 
                        className="navbar-toggler shadow-none border-0" 
                        type="button" 
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                </div>

                {/* isMobileMenuOpen */}
                <div className={`collapse navbar-collapse ${isMobileMenuOpen ? 'show' : ''}`} id="navbarContent">
                    
                    <div className="d-flex flex-column my-3 my-lg-0 px-lg-3 border-start-lg border-end-lg ms-lg-3" onClick={handleLocationClick} style={{ cursor: 'pointer' }}>
                        <small className="text-muted" style={{ fontSize: '11px' }}>Deliver to {locationName}</small>
                        <span className="fw-bold text-dark" style={{ fontSize: '14px' }}>📍 {pincode}</span>
                    </div>

                    <div className="input-group my-3 my-lg-0 mx-lg-4" style={{ maxWidth: '500px' }}>
                        <input
                            type="text"
                            className="form-control border-secondary-subtle shadow-none"
                            placeholder="Search for sports..."
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                if (location.pathname !== "/") navigate("/");
                            }}
                        />
                        <button
                            className="btn text-white px-3 fw-medium"
                            type="button"
                            style={{ backgroundColor: '#3643BA', borderColor: '#3643BA' }}
                            onClick={() => {
                                if (location.pathname !== "/") navigate("/");
                                setIsMobileMenuOpen(false); 
                            }}
                        >
                            Search
                        </button>
                    </div>

                    <div className="navbar-nav ms-auto d-flex flex-column flex-lg-row gap-3 gap-lg-4 fw-bold align-items-lg-center">
                        <span className="nav-link p-0 text-dark" style={{ cursor: 'pointer' }} onClick={() => {
                            if (setSelectedCat) setSelectedCat("");
                            setSearchQuery("");
                            navigate("/");
                            setIsMobileMenuOpen(false); 
                        }}>Home</span>
                        
                        <div 
                            className="nav-item position-relative"
                            onMouseEnter={() => setShowDropdown(true)}
                            onMouseLeave={() => setShowDropdown(false)}
                            onClick={() => setShowDropdown(!showDropdown)} 
                        >
                            <span className="nav-link p-0 text-dark" style={{ cursor: 'pointer', paddingBottom: '10px' }}>
                                Categories ▾
                            </span>
                            
                            {showDropdown && (
                                <div className="dropdown-menu show shadow-lg border-0 mt-2 p-4 custom-mega-menu" 
                                     style={{ 
                                         position: 'absolute', top: '100%', right: '-100px', 
                                         zIndex: 1000, width: 'max-content', 
                                         borderRadius: '12px', backgroundColor: '#fff'
                                     }}>
                                    
                                    <div className="text-center mb-3 pb-3 border-bottom">
                                        {/* CSS Class added here and inline color removed */}
                                        <span className="fw-bold explore-all-btn" style={{ cursor: 'pointer' }} 
                                            onClick={() => {
                                                if (setSelectedCat) setSelectedCat("");
                                                setSearchQuery("");
                                                navigate("/");
                                                setShowDropdown(false);
                                                setIsMobileMenuOpen(false); 
                                            }}
                                        >
                                            Explore All Products
                                        </span>
                                    </div>
                                    
                                    <div className="custom-flex-layout" style={{ display: 'flex', gap: '50px' }}>
                                        {data?.categories?.map((cat, catIndex) => (
                                            <div key={catIndex} style={{ display: 'flex', flexDirection: 'column', minWidth: '120px' }}>
                                                <span className="text-muted mb-2" style={{ fontSize: '12px', fontWeight: '800', textTransform: 'uppercase' }}>
                                                    {cat.category_name}
                                                </span>
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                                    {cat.sub_categories?.map((sub, subIndex) => (
                                                        <span 
                                                            key={subIndex} 
                                                            style={{ cursor: 'pointer', fontSize: '14px', transition: '0.2s', color: '#444' }} 
                                                            /* sub-category hover effect */
                                                            onMouseEnter={(e) => e.target.style.color = '#3643BA'}
                                                            onMouseLeave={(e) => e.target.style.color = '#444'}
                                                            onClick={() => {
                                                                if (setSelectedCat) setSelectedCat(""); 
                                                                setSearchQuery(sub.sub_name); 
                                                                navigate("/");
                                                                setShowDropdown(false);
                                                                setIsMobileMenuOpen(false); 
                                                            }}
                                                        >
                                                            {sub.sub_name}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <span
                            className="nav-link p-0 text-dark position-relative d-none d-lg-block"
                            style={{ cursor: 'pointer' }}
                            onClick={() => { setIsMobileMenuOpen(false); navigate('/cart'); }}
                        >
                            Cart
                            {cartCount > 0 && (
                                <span className="badge rounded-pill position-absolute top-0 start-100 translate-middle" style={{ fontSize: '10px', backgroundColor: '#3643BA' }}>
                                    {cartCount}
                                </span>
                            )}
                        </span>

                        {isLoggedIn ? (
                            <span className="nav-link p-0 fw-bold text-danger" style={{ cursor: 'pointer' }} 
                                onClick={() => {
                                    setIsLoggedIn(false);
                                    alert("You have logged out successfully!");
                                    setIsMobileMenuOpen(false); 
                                }}
                            >
                                Logout
                            </span>
                        ) : (
                            <span className="nav-link p-0 text-dark" style={{ cursor: 'pointer' }} 
                                onClick={() => {
                                    navigate('/signin');
                                    setIsMobileMenuOpen(false); 
                                }}
                            >
                                Sign In
                            </span>
                        )}

                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;