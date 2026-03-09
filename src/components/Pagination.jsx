import '../styles/Pagination.css';

const Pagination = ({ total, limit, skip, onPageChange }) => {
    const totalPages = Math.ceil(total / limit);
    const currentPage = Math.floor(skip / limit) + 1;

    if (totalPages <= 1) return null;

    const renderPageButtons = () => {
        const buttons = [];
        const startPage = Math.max(1, currentPage - 2);
        const endPage = Math.min(totalPages, startPage + 4);

        for (let i = startPage; i <= endPage; i++) {
            buttons.push(
                <button
                    key={i}
                    className={`page-btn ${currentPage === i ? 'active' : ''}`}
                    onClick={() => onPageChange((i - 1) * limit)}
                >
                    {i}
                </button>
            );
        }
        return buttons;
    };

    return (
        <div className="pagination fade-in">
            <button
                className="nav-btn"
                disabled={currentPage === 1}
                onClick={() => onPageChange(skip - limit)}
            >
                ← Prev
            </button>
            <div className="page-numbers">
                {renderPageButtons()}
            </div>
            <button
                className="nav-btn"
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(skip + limit)}
            >
                Next →
            </button>
        </div>
    );
};

export default Pagination;
