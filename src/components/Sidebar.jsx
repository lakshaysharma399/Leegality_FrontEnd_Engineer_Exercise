import React, { useMemo } from 'react';
import './Sidebar.css';

const Sidebar = ({ categories, currentFilters, onFilterChange, productsForBrands }) => {
    const { category, minPrice, maxPrice, brands } = currentFilters;

    // Extract unique brands from the list of products
    // In a real app, brands would likely come from an API endpoint or a more comprehensive search
    const uniqueBrands = useMemo(() => {
        const brandSet = new Set();
        productsForBrands.forEach(p => {
            if (p.brand) brandSet.add(p.brand);
        });
        return Array.from(brandSet).sort();
    }, [productsForBrands]);

    const handleCategoryToggle = (cat) => {
        onFilterChange({ category: category === cat.slug ? '' : cat.slug });
    };

    const handleBrandToggle = (brand) => {
        let newBrands = [...brands];
        if (newBrands.includes(brand)) {
            newBrands = newBrands.filter(b => b !== brand);
        } else {
            newBrands.push(brand);
        }
        onFilterChange({ brands: newBrands.join(',') });
    };

    return (
        <div className="sidebar">
            <div className="filter-group">
                <h3>Categories</h3>
                <div className="filter-list">
                    {categories.map((cat) => (
                        <label key={cat.slug} className="filter-item">
                            <input
                                type="checkbox"
                                checked={category === cat.slug}
                                onChange={() => handleCategoryToggle(cat)}
                            />
                            <span>{cat.name}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="filter-divider"></div>

            <div className="filter-group">
                <h3>Price Range</h3>
                <div className="price-inputs">
                    <input
                        type="number"
                        placeholder="Min"
                        value={minPrice}
                        onChange={(e) => onFilterChange({ minPrice: e.target.value })}
                    />
                    <input
                        type="number"
                        placeholder="Max"
                        value={maxPrice}
                        onChange={(e) => onFilterChange({ maxPrice: e.target.value })}
                    />
                </div>
                <button className="apply-btn" onClick={() => onFilterChange({})}>Apply</button>
            </div>

            <div className="filter-divider"></div>

            <div className="filter-group">
                <h3>Brands</h3>
                <div className="filter-list">
                    {uniqueBrands.length > 0 ? (
                        uniqueBrands.map((brand) => (
                            <label key={brand} className="filter-item">
                                <input
                                    type="checkbox"
                                    checked={brands.includes(brand)}
                                    onChange={() => handleBrandToggle(brand)}
                                />
                                <span>{brand}</span>
                            </label>
                        ))
                    ) : (
                        <p className="no-data">No brands available</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
