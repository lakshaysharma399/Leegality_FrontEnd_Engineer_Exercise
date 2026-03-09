import { useState, useMemo, useEffect } from 'react';
import '../styles/FilterSidebar.css';

const FilterSidebar = ({ categories, currentFilters, onFilterChange, allProducts, searchQuery, onSearchChange }) => {
    const [localMinPrice, setLocalMinPrice] = useState(currentFilters.minPrice || '');
    const [localMaxPrice, setLocalMaxPrice] = useState(currentFilters.maxPrice || '');

    useEffect(() => {
        setLocalMinPrice(currentFilters.minPrice || '');
        setLocalMaxPrice(currentFilters.maxPrice || '');
    }, [currentFilters.minPrice, currentFilters.maxPrice]);

    // Extract unique brands
    const availableBrands = useMemo(() => {
        const brands = allProducts.map(p => p.brand).filter(Boolean);
        return Array.from(new Set(brands)).sort();
    }, [allProducts]);

    const handleCategoryToggle = (catSlug) => {
        const currentCats = currentFilters.category ? currentFilters.category.split(',') : [];
        let newCats;
        if (currentCats.includes(catSlug)) {
            newCats = currentCats.filter(c => c !== catSlug);
        } else {
            newCats = [...currentCats, catSlug];
        }
        onFilterChange({ category: newCats.join(','), brand: '' });
    };

    const handleBrandToggle = (brandName) => {
        const currentBrands = currentFilters.brand ? currentFilters.brand.split(',') : [];
        let newBrands;
        if (currentBrands.includes(brandName)) {
            newBrands = currentBrands.filter(b => b !== brandName);
        } else {
            newBrands = [...currentBrands, brandName];
        }
        onFilterChange({ brand: newBrands.join(',') });
    };

    const handleApplyPrice = () => {
        onFilterChange({ minPrice: localMinPrice, maxPrice: localMaxPrice });
    };

    return (
        <aside className="filter-sidebar">
            <div className="sidebar-search">
                <div className="search-input-wrapper">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                </div>
            </div>

            <div className="filter-section">
                <h4>Categories</h4>
                <div className="checkbox-list">
                    {categories.map(cat => (
                        <label key={cat.slug} className="checkbox-item">
                            <input
                                type="checkbox"
                                checked={(currentFilters.category || '').split(',').includes(cat.slug)}
                                onChange={() => handleCategoryToggle(cat.slug)}
                            />
                            <span className="checkbox-label">{cat.name}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="filter-section">
                <h4>Price Range</h4>
                <div className="price-range-grid">
                    <input
                        type="number"
                        placeholder="Min"
                        value={localMinPrice}
                        onChange={(e) => setLocalMinPrice(e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Max"
                        value={localMaxPrice}
                        onChange={(e) => setLocalMaxPrice(e.target.value)}
                    />
                </div>
                <button className="apply-price-btn" onClick={handleApplyPrice}>
                    Apply
                </button>
            </div>

            <div className="filter-section">
                <h4>Brands</h4>
                <div className="checkbox-list brand-scroll">
                    {availableBrands.map(brand => (
                        <label key={brand} className="checkbox-item">
                            <input
                                type="checkbox"
                                checked={(currentFilters.brand || '').split(',').includes(brand)}
                                onChange={() => handleBrandToggle(brand)}
                            />
                            <span className="checkbox-label">{brand}</span>
                        </label>
                    ))}
                </div>
            </div>
        </aside>
    );
};

export default FilterSidebar;
