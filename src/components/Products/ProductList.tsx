import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { ProductCard } from './ProductCard';

interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  category: string | null;
  stock: number;
}

export const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    
    // Mock products for development
    const mockProducts: Product[] = [
      {
        id: '1',
        name: 'Premium Wireless Headphones',
        description: 'High-quality sound with noise cancellation',
        price: 199.99,
        image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
        category: 'Electronics',
        stock: 15,
      },
      {
        id: '2',
        name: 'Smart Watch',
        description: 'Track your fitness and stay connected',
        price: 299.99,
        image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
        category: 'Electronics',
        stock: 8,
      },
      {
        id: '3',
        name: 'Designer Sunglasses',
        description: 'UV protection with stylish design',
        price: 149.99,
        image_url: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400',
        category: 'Fashion',
        stock: 20,
      },
      {
        id: '4',
        name: 'Leather Backpack',
        description: 'Durable and spacious travel backpack',
        price: 179.99,
        image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        category: 'Fashion',
        stock: 12,
      },
      {
        id: '5',
        name: 'Portable Power Bank',
        description: '20000mAh capacity with fast charging',
        price: 49.99,
        image_url: 'https://images.unsplash.com/photo-1609034227505-5876f6aa4e90?w=400',
        category: 'Electronics',
        stock: 30,
      },
      {
        id: '6',
        name: 'Coffee Maker Pro',
        description: 'Brew the perfect cup every time',
        price: 129.99,
        image_url: 'https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=400',
        category: 'Home',
        stock: 10,
      },
    ];

    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        setProducts(data);
      } else {
        // Use mock data if database is not available
        setProducts(mockProducts);
      }
    } catch (err) {
      // Use mock data on error
      setProducts(mockProducts);
    }
    
    setLoading(false);
  };

  const categories = ['all', ...new Set(products.map(p => p.category).filter(Boolean) as string[])];

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-xl font-bold">Loading products...</div>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="mb-8">
        <h2 className="text-4xl font-bold mb-4">Our Products</h2>
        <div className="flex gap-2 flex-wrap">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 font-bold border-2 border-black transition-colors ${
                selectedCategory === category
                  ? 'bg-black text-white'
                  : 'bg-white text-black hover:bg-gray-100'
              }`}
            >
              {category === 'all' ? 'All Products' : category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12 text-gray-600">
          No products found in this category.
        </div>
      )}
    </div>
  );
};
