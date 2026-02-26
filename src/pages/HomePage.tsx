import { ProductList } from '../components/Products/ProductList';

export const HomePage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-6xl font-bold mb-4">ELITE STORE</h1>
        <p className="text-xl text-gray-600">
          Discover premium quality products at unbeatable prices
        </p>
      </div>

      <ProductList />
    </div>
  );
};
