import { useState, useEffect } from 'react';
import axios from 'axios';

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // Fetch from multiple sources to get more products
        const [fakeStoreRes, dummyJsonRes] = await Promise.all([
          axios.get('https://fakestoreapi.com/products'),
          axios.get('https://dummyjson.com/products?limit=50')
        ]);
        
        const fakeStoreProducts = fakeStoreRes.data;
        
        // Map DummyJSON products to match FakeStore API structure
        const dummyProducts = dummyJsonRes.data.products.map(p => ({
          id: `dummy-${p.id}`,
          title: p.title,
          price: p.price,
          category: p.category,
          description: p.description,
          image: p.thumbnail,
          rating: { rate: p.rating, count: p.stock }
        }));

        setProducts([...fakeStoreProducts, ...dummyProducts]);
        setError(null);
      } catch (err) {
        setError(err.message || 'Failed to fetch products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return { products, loading, error };
};
