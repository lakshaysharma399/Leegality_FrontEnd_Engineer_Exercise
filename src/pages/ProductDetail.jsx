import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProductById } from '../services/api';
import Header from '../components/Header';
import '../styles/ProductDetail.css';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [activeImage, setActiveImage] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadProduct = async () => {
            setLoading(true);
            try {
                const data = await fetchProductById(id);
                setProduct(data);
                setActiveImage(data.images[0] || data.thumbnail);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        loadProduct();
        window.scrollTo(0, 0);
    }, [id]);

    if (loading) return (
        <>
            <Header />
            <div className="loader-container">
                <div className="spinner"></div>
                <p>Loading product details...</p>
            </div>
        </>
    );

    if (error) return (
        <>
            <Header />
            <div className="error-state">
                <span className="error-icon">❌</span>
                <h3>Oops! Something went wrong</h3>
                <p>{error}</p>
                <button onClick={() => navigate('/')}>Back to Shop</button>
            </div>
        </>
    );

    if (!product) return null;

    return (
        <div className="product-detail-page fade-in">
            <Header />
            <div className="detail-wrapper">
                <button onClick={() => navigate(-1)} className="back-link">
                    <span>←</span> Back to selection
                </button>

                <div className="product-layout">
                    {/* Image Gallery Section */}
                    <div className="gallery-section">
                        <div className="main-image glass">
                            <img src={activeImage} alt={product.title} />
                        </div>
                        {product.images.length > 1 && (
                            <div className="thumbnail-list">
                                {product.images.map((img, idx) => (
                                    <div
                                        key={idx}
                                        className={`thumb-item ${activeImage === img ? 'active' : ''}`}
                                        onClick={() => setActiveImage(img)}
                                    >
                                        <img src={img} alt={`${product.title} view ${idx}`} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Info Section */}
                    <div className="info-section">
                        <div className="info-header">
                            <span className="info-category">{product.category.replace(/-/g, ' ')}</span>
                            <h1>{product.title}</h1>
                            <div className="info-meta">
                                <div className="brand-tag">Brand: <strong>{product.brand}</strong></div>
                                <div className="rating-display">
                                    <span className="stars">{'★'.repeat(Math.round(product.rating))}</span>
                                    <span className="rating-val">{product.rating}</span>
                                    <span className="reviews-count">({product.reviews?.length || 0} reviews)</span>
                                </div>
                            </div>
                        </div>

                        <div className="price-section">
                            <div className="price-box">
                                <span className="current-price">${product.price}</span>
                                {product.discountPercentage > 0 && (
                                    <div className="discount-info">
                                        <span className="old-price">
                                            ${Math.round(product.price * (1 + product.discountPercentage / 100))}
                                        </span>
                                        <span className="save-badge">Save {Math.round(product.discountPercentage)}%</span>
                                    </div>
                                )}
                            </div>
                            <div className="stock-status">
                                <span className={`status-dot ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}></span>
                                {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                            </div>
                        </div>

                        <div className="description-box">
                            <h3>Description</h3>
                            <p>{product.description}</p>
                        </div>

                        <div className="action-buttons">
                            <button className="add-to-cart-btn">Add to Cart</button>
                            <button className="buy-now-btn">Buy Now</button>
                        </div>

                        <div className="trust-badges">
                            <div className="badge-item">
                                <span className="badge-icon">🚚</span>
                                <span className="badge-label">{product.shippingInformation}</span>
                            </div>
                            <div className="badge-item">
                                <span className="badge-icon">🛡️</span>
                                <span className="badge-label">{product.warrantyInformation}</span>
                            </div>
                            <div className="badge-item">
                                <span className="badge-icon">🔄</span>
                                <span className="badge-label">{product.returnPolicy}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Reviews Section */}
                {product.reviews && product.reviews.length > 0 && (
                    <div className="reviews-section glass">
                        <h2>Verified Customer Reviews</h2>
                        <div className="reviews-grid">
                            {product.reviews.map((review, idx) => (
                                <div key={idx} className="review-card">
                                    <div className="review-header">
                                        <div className="reviewer-avatar">
                                            {review.reviewerName.charAt(0)}
                                        </div>
                                        <div className="reviewer-info">
                                            <div className="reviewer-name">{review.reviewerName}</div>
                                            <div className="review-date">
                                                {new Date(review.date).toLocaleDateString()}
                                            </div>
                                        </div>
                                        <div className="review-rating">
                                            {'★'.repeat(review.rating)}
                                        </div>
                                    </div>
                                    <p className="review-comment">"{review.comment}"</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductDetail;
