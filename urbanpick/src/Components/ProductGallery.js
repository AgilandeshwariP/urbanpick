import React, { useState, useEffect } from 'react';
import IndexPage from "./IndexPage"; 
import AutoSlider from './AutoSlider';

function ProductGallery({ data, selectedCat, setSelectedCat, searchQuery, onAddToCart, cartItems }) {
    const [selectedSubCat, setSelectedSubCat] = useState("All");

    useEffect(() => {
        setSelectedSubCat("All");
    }, [selectedCat]);

    let displayedProducts = [];

    if (data && data.categories) {
        data.categories.forEach(cat => {
            if (!selectedCat || cat.category_name === selectedCat) {
                cat.sub_categories?.forEach(sub => {
                    if (selectedSubCat === "All" || sub.sub_name === selectedSubCat) {
                        if (sub.products) {
                            const productsWithCategoryInfo = sub.products.map(p => ({
                                ...p,
                                parent_category: cat.category_name,
                                parent_sub_category: sub.sub_name
                            }));
                            displayedProducts.push(...productsWithCategoryInfo);
                        }
                    }
                });
            }
        });
    }

    // 2. "s", "sh", "shoe" 
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        displayedProducts = displayedProducts.filter(product => {
           
            const matchName = product.name?.toLowerCase().includes(query);

            const matchDesc = product.description?.toLowerCase().includes(query);
           
            const matchTags = product.tags?.some(tag => tag.toLowerCase().includes(query));
            
            const matchSubCat = product.parent_sub_category?.toLowerCase().includes(query);
            const matchCat = product.parent_category?.toLowerCase().includes(query);
            
            return matchName || matchDesc || matchTags || matchSubCat || matchCat;
        });
    }

    return (
        <div style={{ padding: '20px', fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif" }}>

            {/* not searching, Categories and Banner view */}
            {!searchQuery && !selectedCat && (
                <>
                    <h3 style={{ fontWeight: '600', marginBottom: '20px', color: '#222' }}>Explore Categories</h3>

                    <div style={{ display: 'flex', gap: '40px', overflowX: 'auto', marginBottom: '40px', paddingBottom: '15px' }}>
                        {data?.categories?.map((category, index) => (
                            <div
                                key={index}
                                onClick={() => setSelectedCat(category.category_name)}
                                style={{
                                    minWidth: '160px', border: '1px solid #e0e0e0',
                                    textAlign: 'center', cursor: 'pointer', borderRadius: '4px', overflow: 'hidden',
                                    backgroundColor: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                                }}
                            >
                                <img src={category.category_image} alt={category.category_name} style={{ width: '100%', height: '120px', objectFit: 'cover' }} />
                                <h6 style={{ padding: '12px 0', margin: 0, fontWeight: '500', color: '#222', fontSize: '15px' }}>
                                    {category.category_name}
                                </h6>
                            </div>
                        ))}
                    </div>
                    <AutoSlider />
                </>
            )}

            {/* Sub-categories cart */}
            {!searchQuery && selectedCat && (
                <>
                    <div style={{ marginBottom: '25px', fontSize: '14px', color: '#666', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span onClick={() => setSelectedCat("")} style={{ cursor: 'pointer', color: '#007bff' }}>Home</span>
                        <span style={{ color: '#ccc' }}>/</span>
                        <span
                            onClick={() => setSelectedSubCat("All")}
                            style={{ cursor: 'pointer', color: selectedSubCat === "All" ? "#222" : "#007bff", fontWeight: selectedSubCat === "All" ? "600" : "normal" }}
                        >
                            {selectedCat}
                        </span>
                        {selectedSubCat !== "All" && (
                            <>
                                <span style={{ color: '#ccc' }}>/</span>
                                <span style={{ fontWeight: '600', color: '#222' }}>{selectedSubCat}</span>
                            </>
                        )}
                    </div>

                    <h2 style={{ marginBottom: '30px', fontWeight: '600', color: '#222' }}>{selectedCat}</h2>

                    <div style={{ display: 'flex', gap: '30px', marginBottom: '40px', flexWrap: 'wrap' }}>
                        {data?.categories?.find(cat => cat.category_name === selectedCat)?.sub_categories?.map((sub, idx) => (
                            <div
                                key={idx}
                                onClick={() => setSelectedSubCat(sub.sub_name)}
                                style={{ textAlign: 'center', cursor: 'pointer', opacity: selectedSubCat === sub.sub_name || selectedSubCat === "All" ? 1 : 0.6, width: '90px' }}
                            >
                                <div style={{
                                    width: '90px', height: '90px', borderRadius: '50%',
                                    border: selectedSubCat === sub.sub_name ? '2px solid #007bff' : '1px solid #eee',
                                    overflow: 'hidden', backgroundColor: '#fff', padding: '3px'
                                }}>
                                    <img
                                        src={sub.sub_image} alt={sub.sub_name}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                                        onError={(e) => { e.target.src = "https://dummyimage.com/90x90/f4f4f4/999999&text=No+Img"; }}
                                    />
                                </div>
                                <p style={{ marginTop: '10px', fontSize: '13px', fontWeight: selectedSubCat === sub.sub_name ? '600' : '500', color: '#333', lineHeight: '1.2' }}>
                                    {sub.sub_name}
                                </p>
                            </div>
                        ))}
                    </div>
                    <hr style={{ borderColor: '#eee', marginBottom: '30px' }} />
                </>
            )}

            {/* Title Section */}
            <h3 style={{ fontWeight: '600', marginBottom: '25px', color: '#222', marginTop: searchQuery ? '20px' : '0' }}>
                {searchQuery ? `Search Results for "${searchQuery}"` : (selectedCat ? `${selectedCat} Products` : "All Products Collection")}
            </h3>

            {/* PRODUCT GRID & "NOT FOUND" */}
            {displayedProducts.length > 0 ? (
                <div className="row g-4 mt-2">
                    {displayedProducts.map((product, index) => (
                        <IndexPage key={product.id || index} product={product} onAddToCart={onAddToCart} cartItems={cartItems} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-5 my-5 bg-light rounded" style={{ border: '1px dashed #ccc' }}>
                    <h4 className="text-muted fw-bold mb-3">Oops! No products found for "{searchQuery}" 😕</h4>
                    <p className="text-secondary">Try searching with a different spelling.</p>
                </div>
            )}

        </div>
    );
}

export default ProductGallery;