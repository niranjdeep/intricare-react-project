import { useEffect, useState } from "react";

export default function ProductForm({ onSubmit, editing }) {
  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
  });

  useEffect(() => {
    if (editing) setForm(editing);
  }, [editing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ title: "", price: "", category: "" });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        placeholder="Product Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
      />
      <input
        placeholder="Price"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
        required
      />
      <input
        placeholder="Category"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
        required
      />
      <button type="submit">
        {editing ? "Update" : "Add"}
      </button>
    </form>
  );
}
