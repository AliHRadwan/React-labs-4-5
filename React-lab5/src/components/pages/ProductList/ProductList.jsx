import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../../store/slices/cartSlice';

const ProductList = () => {
    const dispatch = useDispatch();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const limit = 10;

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const skip = (currentPage - 1) * limit;
                const response = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
                const data = await response.json();
                setProducts(data.products);
                setTotalPages(Math.ceil(data.total / limit));
            } catch (error) {
                console.error("Error fetching products:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [currentPage]);

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo(0, 0);
    };

    if (loading) {
        return (
            <div className="container my-5 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="container my-5">
            <h2 className="mb-4 text-center">Our Products</h2>
            <div className="row">
                {products.map((product) => (
                    <div key={product.id} className="col-md-4 mb-4">
                        <div className="card h-100 shadow-sm position-relative">
                            <div className="position-absolute top-0 start-0 m-2" style={{ zIndex: 1 }}>
                                {product.stock > 0 ? (
                                    <span className="badge bg-success">In Stock</span>
                                ) : (
                                    <span className="badge bg-danger">Out of Stock</span>
                                )}
                            </div>

                            <Link to={`/product-details/${product.id}`} className="text-decoration-none text-dark h-100 d-flex flex-column">
                                <img
                                    src={product.thumbnail}
                                    className="card-img-top"
                                    alt={product.title}
                                    style={{ height: '200px', objectFit: 'contain', padding: '10px' }}
                                />
                                <div className="card-body d-flex flex-column flex-grow-1">
                                    <h5 className="card-title">{product.title}</h5>
                                    <p className="card-text text-muted">${product.price}</p>
                                    <p className="card-text">
                                        {product.description.substring(0, 80)}...
                                    </p>
                                    <div className="mt-auto d-flex gap-2">
                                        <button
                                            className="btn btn-success flex-grow-1"
                                            disabled={product.stock === 0}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                dispatch(addToCart(product));
                                            }}
                                        >
                                            Add to Cart
                                        </button>
                                        <span className="btn btn-primary flex-grow-1">
                                            View Details
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            <div className="d-flex justify-content-center mt-4">
                <nav aria-label="Page navigation">
                    <ul className="pagination">
                        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                            <button
                                className="page-link"
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                            >
                                Previous
                            </button>
                        </li>

                        {[...Array(totalPages)].map((_, index) => {
                            const page = index + 1;
                            return (
                                <li key={page} className={`page-item ${page === currentPage ? 'active' : ''}`}>
                                    <button
                                        className="page-link"
                                        onClick={() => handlePageChange(page)}
                                    >
                                        {page}
                                    </button>
                                </li>
                            );
                        })}

                        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                            <button
                                className="page-link"
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                            >
                                Next
                            </button>
                        </li>
                    </ul>
                </nav>
            </div>
        </div>
    )
}

export default ProductList;