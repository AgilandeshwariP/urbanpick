import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import HeroBanner from './Components/HeroBanner';
import ProductGallery from './Components/ProductGallery';
import ProductDescription from './Components/ProductDescription';
import Cart from './Components/Cart'; 
import Footer from './Components/Footer';
import Data from './Data/myproducts.json';
import SignIn from './Components/SignIn'; // 🚀 புதிதாக SignIn-ஐ Import செய்துள்ளோம்

function App() {
  const [selectedCat, setSelectedCat] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [favCount, setFavCount] = useState(0);
  
  // கார்ட்டில் உள்ள பொருட்கள்
  const [cartItems, setCartItems] = useState([]); 

  // 🚀 யூசர் லாகின் செய்துள்ளாரா எனத் தெரிந்துகொள்ள State
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // கார்ட்டில் ID-ஐ மட்டுமே சேர்க்கும் பங்க்ஷன்
  const onAddToCart = (product) => {
    const productId = typeof product === 'object' ? product.id : product;
    if (!cartItems.includes(productId)) {
      setCartItems([...cartItems, productId]); 
    }
  };

  return (
    <Router>
      <Navbar 
        data={Data}
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        cartCount={cartItems.length} 
        favCount={favCount} 
        setSelectedCat={setSelectedCat} 
        isLoggedIn={isLoggedIn} // 🚀 Navbar-க்கு அனுப்புகிறோம்
        setIsLoggedIn={setIsLoggedIn} // 🚀 Navbar-க்கு அனுப்புகிறோம்
      />

      <Routes>
        <Route path="/" element={
          <>
            <HeroBanner />
            <ProductGallery
              data={Data}
              selectedCat={selectedCat}
              setSelectedCat={setSelectedCat}
              searchQuery={searchQuery} 
              onAddToCart={onAddToCart} 
              cartItems={cartItems}
            />
          </>
        } />

        <Route path="/product/:id" element={
          <ProductDescription 
            data={Data} 
            onAddToCart={onAddToCart} 
            cartItems={cartItems} 
          />
        } />

        <Route path="/cart" element={
          <Cart 
            data={Data} 
            cartItems={cartItems} 
          />
        } />
        
        {/* 🚀 நிஜமான SignIn பக்கத்திற்கான Route */}
        <Route path="/signin" element={
          <SignIn setIsLoggedIn={setIsLoggedIn} /> 
        } />
        
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;