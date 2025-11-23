import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../../store/slices/cartSlice';

const ProductDetails = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            try {
                const response = await fetch(`https://dummyjson.com/products/${id}`);
                if (!response.ok) {
                    throw new Error('Product not found');
                }
                const data = await response.json();
                setProduct(data);
            } catch (error) {
                console.error("Error fetching product:", error);
                setProduct(null);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <div className="container my-5 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="container my-5 text-center">
                <h2>Product not found</h2>
            </div>
        );
    }

    return (
        <div className="container my-5">
            <div className="row align-items-center">
                <div className="col-md-6">
                    <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="img-fluid rounded shadow"
                        style={{ maxHeight: '500px', objectFit: 'contain', width: '100%' }}
                    />
                </div>
                <div className="col-md-6">
                    <h2 className="display-4">{product.title}</h2>
                    <h4 className="text-muted mb-3">${product.price}</h4>

                    <div className="mb-3">
                        <span className="badge bg-secondary me-2">{product.category}</span>
                        <span className="badge bg-info text-dark me-2">{product.brand}</span>
                        <span className="badge bg-warning text-dark">★ {product.rating}</span>
                    </div>

                    <p className="lead">{product.description}</p>

                    <div className="mb-3">
                        {product.stock > 0 ? (
                            <div>
                                <span className="badge bg-success mb-2">In Stock</span>
                                <p className="text-muted">Quantity: {product.stock} items left</p>
                            </div>
                        ) : (
                            <span className="badge bg-danger">Out of Stock</span>
                        )}
                    </div>

                    <div className="mt-4">
                        <button
                            className="btn btn-success"
                            onClick={() => dispatch(addToCart(product))}
                            disabled={product.stock === 0}
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductDetails;