import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import ProductGrid from '../components/ProductGrid';
import Pagination from '../components/Pagination';
import { api } from '../services/api';
import './ListingPage.css';

const ListingPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [total, setTotal] = useState(0);

    const currentPage = parseInt(searchParams.get('page')) || 1;
    const currentCategory = searchParams.get('category') || '';
    const minPrice = searchParams.get('minPrice') || '';
    const maxPrice = searchParams.get('maxPrice') || '';
    const selectedBrands = searchParams.get('brands')?.split(',') || [];

    const limit = 20;

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await api.getCategories();
                setCategories(data);
            } catch (err) {
                console.error('Error fetching categories:', err);
            }
        };
        fetchCategories();
    }, []);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            setError(null);
            try {
                let data;
                const skip = (currentPage - 1) * limit;

                if (currentCategory) {
                    data = await api.getProductsByCategory(currentCategory, { limit, skip });
                } else {
                    data = await api.getProducts({ limit: 100 }); // Fetch more for client-side brand/price filtering if needed
                }

                let filteredProducts = data.products;

                // Brand filtering (Client side since API doesn't support combined brand/category/price well)
                if (selectedBrands.length > 0) {
                    filteredProducts = filteredProducts.filter(p => selectedBrands.includes(p.brand));
                }

                // Price filtering
                if (minPrice) {
                    filteredProducts = filteredProducts.filter(p => p.price >= parseFloat(minPrice));
                }
                if (maxPrice) {
                    filteredProducts = filteredProducts.filter(p => p.price <= parseFloat(maxPrice));
                }

                setProducts(filteredProducts.slice(skip, skip + limit));
                setTotal(filteredProducts.length);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [currentPage, currentCategory, minPrice, maxPrice, selectedBrands.join(',')]);

    const handleFilterChange = (newFilters) => {
        const params = new URLSearchParams(searchParams);
        Object.keys(newFilters).forEach(key => {
            if (newFilters[key]) {
                params.set(key, newFilters[key]);
            } else {
                params.delete(key);
            }
        });
        params.set('page', '1'); // Reset to page 1 on filter change
        setSearchParams(params);
    };

    return (
        <div className="listing-page container">
            <div className="listing-layout">
                <aside className="sidebar-container">
                    <Sidebar
                        categories={categories}
                        currentFilters={{ category: currentCategory, minPrice, maxPrice, brands: selectedBrands }}
                        onFilterChange={handleFilterChange}
                        productsForBrands={products} // Ideally would need more products to get all unique brands
                    />
                </aside>
                <section className="products-container">
                    {loading ? (
                        <div className="loading">Loading products...</div>
                    ) : error ? (
                        <div className="error">Error: {error}</div>
                    ) : (
                        <>
                            <ProductGrid products={products} />
                            <Pagination
                                currentPage={currentPage}
                                totalItems={total}
                                itemsPerPage={limit}
                                onPageChange={(page) => handleFilterChange({ page })}
                            />
                        </>
                    )}
                </section>
            </div>
        </div>
    );
};

export default ListingPage;
