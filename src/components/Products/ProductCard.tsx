import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';

interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  category: string | null;
  stock: number;
}

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const { user } = useAuth();

  const handleAddToCart = () => {
    if (!user) {
      alert('Please login to add items to cart');
      return;
    }
    addToCart(product.id);
  };

  return (
    <div className="bg-white border-2 border-black overflow-hidden hover:shadow-xl transition-shadow">
      <div className="aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.image_url || 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg'}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <div className="text-xs uppercase tracking-wide text-gray-600 mb-1">
          {product.category}
        </div>
        <h3 className="text-xl font-bold mb-2">{product.name}</h3>
        <p className="text-gray-700 text-sm mb-4 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold">${product.price}</span>
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="bg-black text-white px-4 py-2 font-bold hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-colors"
          >
            <ShoppingCart size={18} />
            Add to Cart
          </button>
        </div>
        {product.stock < 10 && product.stock > 0 && (
          <p className="text-xs text-red-600 mt-2">Only {product.stock} left in stock!</p>
        )}
        {product.stock === 0 && (
          <p className="text-xs text-red-600 mt-2 font-bold">Out of Stock</p>
        )}
      </div>
    </div>
  );
};
