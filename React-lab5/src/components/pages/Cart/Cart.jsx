import { useSelector, useDispatch } from 'react-redux';
import { addToCart, removeFromCart, decreaseQuantity, selectCartItems, selectCartTotal } from '../../../store/slices/cartSlice';

const Cart = () => {
    const cartItems = useSelector(selectCartItems);
    const total = useSelector(selectCartTotal);
    const dispatch = useDispatch();

    if (cartItems.length === 0) {
        return (
            <div className="container my-5 text-center">
                <h3>Your cart is empty</h3>
            </div>
        );
    }

    return (
        <div className="container my-5">
            <h2 className="mb-4">Shopping Cart</h2>
            <div className="table-responsive">
                <table className="table align-middle">
                    <thead>
                        <tr>
                            <th scope="col">Product</th>
                            <th scope="col">Price</th>
                            <th scope="col">Quantity</th>
                            <th scope="col">Total</th>
                            <th scope="col">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cartItems.map((item) => (
                            <tr key={item.id}>
                                <td>
                                    <div className="d-flex align-items-center">
                                        <img
                                            src={item.thumbnail}
                                            alt={item.title}
                                            style={{ width: '80px', height: '80px', objectFit: 'cover', marginRight: '15px' }}
                                            className="img-thumbnail"
                                        />
                                        <div>
                                            <h5 className="mb-1">{item.title}</h5>
                                            <p className="text-muted mb-0 small" style={{ maxWidth: '250px' }}>
                                                {item.description.substring(0, 50)}...
                                            </p>
                                        </div>
                                    </div>
                                </td>
                                <td>${item.price}</td>
                                <td>
                                    <div className="d-flex align-items-center">
                                        <button
                                            className="btn btn-outline-secondary btn-sm me-2"
                                            onClick={() => dispatch(decreaseQuantity(item.id))}
                                        >
                                            -
                                        </button>
                                        <span className="fw-bold">{item.quantity}</span>
                                        <button
                                            className="btn btn-outline-secondary btn-sm ms-2"
                                            onClick={() => dispatch(addToCart(item))}
                                            disabled={item.quantity >= item.stock}
                                        >
                                            +
                                        </button>
                                    </div>
                                </td>
                                <td>${(item.price * item.quantity).toFixed(2)}</td>
                                <td>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => dispatch(removeFromCart(item.id))}
                                    >
                                        Remove
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="d-flex justify-content-end mt-4">
                <h4>Total: <span className="text-primary">${total.toFixed(2)}</span></h4>
            </div>
        </div>
    );
};

export default Cart;