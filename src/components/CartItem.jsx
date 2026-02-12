function CartItem({ item, removeFromCart }) {
  return (
    <div className="flex justify-between items-center border p-4 rounded-lg shadow">
      <div className="flex items-center gap-4">
        <img 
          src={item.images[0]} 
          alt={item.title} 
          className="w-20 h-20 object-cover rounded"
        />
        <div>
          <h3 className="font-bold">{item.title}</h3>
          <p className="text-gray-600">${item.price}</p>
        </div>
      </div>

      <button
        onClick={() => removeFromCart(item.id)}
        className="bg-red-500 text-white px-3 py-1 rounded"
      >
        Remove
      </button>
    </div>
  );
}

export default CartItem;
