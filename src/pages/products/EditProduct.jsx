import DashboardLayout from "../../components/layout/DashboardLayout";
import { useParams } from "react-router-dom";

const EditProduct = () => {
  const { id } = useParams();

  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold mb-6">Edit Product ID: {id}</h2>

      <div className="bg-white p-6 rounded-xl shadow max-w-lg">
        <div className="flex flex-col gap-4">
          <input className="border p-2 rounded" placeholder="Product Name" />
          <input className="border p-2 rounded" placeholder="Category" />
          <input type="number" className="border p-2 rounded" placeholder="Price" />
          <input type="number" className="border p-2 rounded" placeholder="Stock" />

          <button className="bg-green-600 text-white py-2 rounded-lg">
            Update Product
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default EditProduct;