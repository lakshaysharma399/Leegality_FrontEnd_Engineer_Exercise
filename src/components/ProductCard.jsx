import { Link } from 'react-router-dom';
import '../styles/ProductCard.css';

const ProductCard = ({ product }) => {
    const { id, title, price, rating, thumbnail, category, discountPercentage } = product;

    const originalPrice = (price / (1 - discountPercentage / 100)).toFixed(2);
    const starRating = Math.round(rating);

    return (
        <Link to={`/product/${id}`} className="product-card">
            <div className="image-container">
                {discountPercentage > 10 && (
                    <span className="discount-badge">-{Math.round(discountPercentage)}%</span>
                )}
                <img src={thumbnail} alt={title} className="product-image" loading="lazy" />
            </div>

            <div className="product-info">
                <span className="category">{category.replace(/-/g, ' ')}</span>
                <h3 className="title">{title}</h3>

                <div className="rating">
                    <div className="stars">
                        {'★'.repeat(starRating)}{'☆'.repeat(5 - starRating)}
                    </div>
                    <span className="count">{rating}</span>
                </div>

                <div className="price-container">
                    <span className="current-price">${price}</span>
                    <span className="original-price">${originalPrice}</span>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
