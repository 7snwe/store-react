import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";


function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white shadow-md rounded-xl p-4 hover:shadow-xl transition duration-300">
      
      {/* Image */}
      <img
        src={product.images?.[0]}
        alt={product.title}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />

      {/* Title */}
      <h2 className="text-lg font-bold line-clamp-1">
        {product.title}
      </h2>

      {/* Price */}
      <p className="text-blue-600 font-semibold mt-2">
        ${product.price}
      </p>

      {/* Buttons */}
      <div className="flex justify-between mt-4">
        
        <button
          onClick={() => addToCart(product)}
          className="bg-green-500 text-white px-3 py-2 rounded-lg hover:bg-green-600 transition"
        >
          Add to Cart
        </button>

        <Link
          to={`/products/${product.id}`}
          className="bg-gray-200 px-3 py-2 rounded-lg hover:bg-gray-300 transition"
        >
          Details
        </Link>

      </div>
    </div>
  );
}

export default ProductCard;
