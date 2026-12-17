import { useEffect, useState } from 'react';
import ProductForm from './components/ProductForm.jsx';
import ProductList from './components/ProductList.jsx';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Runs once when the page opens: ask the server for all products
  useEffect(() => {
    fetch('/api/products')
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setProducts)
      .catch(() => setError('Cannot load products. Check that the backend is running.'))
      .finally(() => setLoading(false));
  }, []);

  // Put the new product at the top of the list
  const addToList = (product) => setProducts((old) => [product, ...old]);

  return (
    <main>
      <h1>Product Management System</h1>
      <ProductForm onAdded={addToList} />
      <ProductList products={products} loading={loading} error={error} />
    </main>
  );
}
