import { useState, useEffect, useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts, fetchAllCategories } from '../services/api';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import Pagination from '../components/Pagination';
import Header from '../components/Header';
import '../styles/ProductListing.css';

const ProductListing = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [allFetchedProducts, setAllFetchedProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [total, setTotal] = useState(0);

    // Get current filters from searchParams
    const categoryQuery = searchParams.get('category') || '';
    const minPrice = searchParams.get('minPrice') || '';
    const maxPrice = searchParams.get('maxPrice') || '';
    const brandQuery = searchParams.get('brand') || '';
    const query = searchParams.get('q') || '';
    const skip = parseInt(searchParams.get('skip') || '0', 10);
    const limit = 20;

    const loadData = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            if (categories.length === 0) {
                const cats = await fetchAllCategories();
                setCategories(cats);
            }

            // Fetch a larger set for client-side multi-filtering
            // If there's a search query, use the search endpoint
            const productsData = await fetchProducts({ limit: 100, q: query });
            setAllFetchedProducts(productsData.products);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [query, categories.length]);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const filteredProducts = useMemo(() => {
        let result = [...allFetchedProducts];

        if (categoryQuery) {
            const selectedCats = categoryQuery.split(',');
            result = result.filter(p => selectedCats.includes(p.category));
        }

        if (brandQuery) {
            const selectedBrands = brandQuery.split(',');
            result = result.filter(p => selectedBrands.includes(p.brand));
        }

        if (minPrice) {
            result = result.filter(p => p.price >= parseFloat(minPrice));
        }

        if (maxPrice) {
            result = result.filter(p => p.price <= parseFloat(maxPrice));
        }

        return result;
    }, [allFetchedProducts, categoryQuery, brandQuery, minPrice, maxPrice]);

    const displayProducts = useMemo(() => {
        return filteredProducts.slice(skip, skip + limit);
    }, [filteredProducts, skip, limit]);

    useEffect(() => {
        setTotal(filteredProducts.length);
    }, [filteredProducts]);

    const handleFilterChange = (newFilters) => {
        const updatedParams = new URLSearchParams(searchParams);
        Object.entries(newFilters).forEach(([key, value]) => {
            if (value) {
                updatedParams.set(key, value);
            } else {
                updatedParams.delete(key);
            }
        });
        updatedParams.set('skip', '0');
        setSearchParams(updatedParams);
    };

    const handleSearchChange = (q) => {
        const updatedParams = new URLSearchParams(searchParams);
        if (q) {
            updatedParams.set('q', q);
        } else {
            updatedParams.delete('q');
        }
        updatedParams.set('skip', '0');
        setSearchParams(updatedParams);
    };

    const handlePageChange = (newSkip) => {
        const updatedParams = new URLSearchParams(searchParams);
        updatedParams.set('skip', newSkip);
        setSearchParams(updatedParams);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="product-listing-page fade-in">
            <Header />
            <main className="main-content">
                <FilterSidebar
                    categories={categories}
                    currentFilters={{ category: categoryQuery, minPrice, maxPrice, brand: brandQuery }}
                    onFilterChange={handleFilterChange}
                    allProducts={allFetchedProducts}
                    searchQuery={query}
                    onSearchChange={handleSearchChange}
                />

                <section className="product-section">
                    <div className="listing-header">
                        <h2>{query ? `Search results for "${query}"` : 'All Products'}</h2>
                        <span className="results-count">{total} products found</span>
                    </div>

                    {loading ? (
                        <div className="skeleton-grid">
                            {[...Array(8)].map((_, i) => (
                                <div key={i} className="skeleton-card"></div>
                            ))}
                        </div>
                    ) : error ? (
                        <div className="error-state">
                            <span className="error-icon">⚠️</span>
                            <p>{error}</p>
                            <button onClick={loadData}>Try Again</button>
                        </div>
                    ) : (
                        <>
                            <div className="product-grid">
                                {displayProducts.length > 0 ? (
                                    displayProducts.map(product => (
                                        <ProductCard key={product.id} product={product} />
                                    ))
                                ) : (
                                    <div className="no-products">
                                        <img src="https://cdni.iconscout.com/illustration/premium/thumb/no-product-found-8290613-6632122.png" alt="No products" />
                                        <h3>No products found</h3>
                                        <p>Try adjusting your filters or search query.</p>
                                    </div>
                                )}
                            </div>

                            {total > limit && (
                                <Pagination
                                    total={total}
                                    limit={limit}
                                    skip={skip}
                                    onPageChange={handlePageChange}
                                />
                            )}
                        </>
                    )}
                </section>
            </main>
        </div>
    );
};

export default ProductListing;
