import { useEffect, useState } from 'react';
import { getProducts, addProduct, updateProduct, deleteProduct } from '../api/productApi';
import ProductForm from '../components/ProductForm';
import ProductTable from '../components/ProductTable';
import SearchFilter from '../components/SearchFilter';

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [edit, setEdit] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    getProducts().then(res => setProducts(res.data));
  }, []);

  const handleAdd = async (p) => {
    const res = await addProduct(p);
    setProducts([...products, res.data]);
  };

  const handleUpdate = async (p) => {
    const res = await updateProduct(p.id, p);
    setProducts(products.map(x => x.id === p.id ? res.data : x));
    setEdit(null);
  };

  const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this product?"
  );

  if (!confirmDelete) return;

  await deleteProduct(id);
  setProducts(products.filter((p) => p.id !== id));
};


  // const handleDelete = async (id) => {
  //   await deleteProduct(id);
  //   setProducts(products.filter(p => p.id !== id));
  // };

  return (
    <div className="container">
      <h1>Product Dashboard</h1>
      <SearchFilter search={search} setSearch={setSearch} />
      <ProductForm onSubmit={edit ? handleUpdate : handleAdd} editing={edit} />
      <ProductTable products={products.filter(p => p.title.toLowerCase().includes(search.toLowerCase()))}
        onEdit={setEdit} onDelete={handleDelete} />
    </div>
  );
}