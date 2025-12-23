export default function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Price ($)</th>
            <th>Category</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.title}</td>
              <td>{p.price}</td>
              <td>{p.category}</td>
              <td>
  <div className="actions">
    <button
      className="action-btn edit-btn"
      onClick={() => onEdit(p)}
    >
      Edit
    </button>
    <button
      className="action-btn delete-btn"
      onClick={() => onDelete(p.id)}
    >
      Delete
    </button>
  </div>
</td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
