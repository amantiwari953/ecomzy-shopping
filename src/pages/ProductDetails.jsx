
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { add } from "../redux/CartSlice";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => response.json())
      .then((data) => setProduct(data))
      .catch((error) => console.log(error));
  }, [id]);

  if (!product) {
    return <h2>Loading Product...</h2>;
  }

  return (
    <div className="details-page">
      <div className="details-container">

        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">
          <h1>{product.title}</h1>

          <p className="details-description">
            {product.description}
          </p>

          <h2 className="details-price">
            ${product.price}
          </h2>

          <p className="details-rating">
            ⭐ {product.rating.rate} / 5
          </p>

          <button
            className="details-add-btn"
            onClick={() => dispatch(add(product))}
          >
            Add to Cart
          </button>

        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
