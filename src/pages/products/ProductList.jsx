import DashboardLayout from "../../components/layout/DashboardLayout";
import { products } from "../../data/dummyProducts";
import { Link } from "react-router-dom";

const ProductList = () => {
  return (
    <DashboardLayout>
      <div className="flex justify-between mb-6">
        <h2 className="text-2xl font-bold">Products</h2>
        <Link
          to="/products/add"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add Product
        </Link>
      </div>

      <table className="w-full bg-white shadow rounded-xl">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3">Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="text-center border-t">
              <td className="p-3">{product.name}</td>
              <td>{product.category}</td>
              <td>${product.price}</td>
              <td>{product.stock}</td>
              <td>
                <Link
                  to={`/products/edit/${product.id}`}
                  className="text-blue-600"
                >
                  Edit
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </DashboardLayout>
  );
};

export default ProductList;