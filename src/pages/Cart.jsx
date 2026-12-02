
import { useSelector, useDispatch } from "react-redux";

import {
  remove,
  increase,
  decrease,
} from "../redux/CartSlice";

import "./Cart.css";

function Cart() {
  const cart = useSelector((state) => state.cart.cart);
  const dispatch = useDispatch();

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <h1>My Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your Cart is Empty!</h2>
          <p>Add some products to your cart.</p>
        </div>
      ) : (
        cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.title} />

            <div className="cart-details">
              <h3>{item.title}</h3>

              <p>${item.price.toFixed(2)}</p>

              <div className="quantity-control">
                <button
                  onClick={() => dispatch(decrease(item.id))}
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => dispatch(increase(item.id))}
                >
                  +
                </button>
              </div>

              <button
                className="remove-btn"
                onClick={() => dispatch(remove(item.id))}
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}

      <div className="total-box">
        <h2>Total: ${totalAmount.toFixed(2)}</h2>
      </div>
    </div>
  );
}

export default Cart;
