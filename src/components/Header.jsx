import { useNavigate, useSearchParams } from 'react-router-dom';
import '../styles/Header.css';

const Header = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();
    const searchQuery = searchParams.get('q') || '';

    const handleSearch = (e) => {
        const query = e.target.value;
        const newParams = new URLSearchParams(searchParams);
        if (query) {
            newParams.set('q', query);
        } else {
            newParams.delete('q');
        }
        newParams.set('skip', '0'); // Reset pagination on search
        setSearchParams(newParams);
        if (window.location.pathname !== '/') {
            navigate('/?' + newParams.toString());
        }
    };

    return (
        <header className="main-header">
            <div className="header-content">
                <div className="logo" onClick={() => navigate('/')}>
                    <span className="logo-icon">🛒</span>
                    <span className="logo-text">Leegality<span className="accent">Store</span></span>
                </div>
                <div className="search-bar">
                    <div className="search-input-wrapper">
                        <span className="search-icon">🔍</span>
                        <input
                            type="text"
                            placeholder="Search for products, brands and more..."
                            value={searchQuery}
                            onChange={handleSearch}
                        />
                    </div>
                </div>
                <div className="header-icons">
                    <button className="icon-btn dark" aria-label="Cart">
                        <span className="icon">🛍️</span>
                        <span className="badge">3</span>
                    </button>
                    <button className="icon-btn dark" aria-label="Profile">
                        <span className="icon">👤</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
