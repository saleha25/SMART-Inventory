import DashboardLayout from "../../components/layout/DashboardLayout";

const AddProduct = () => {
  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold mb-6">Add Product</h2>

      <div className="bg-white p-6 rounded-xl shadow max-w-lg">
        <div className="flex flex-col gap-4">
          <input className="border p-2 rounded" placeholder="Product Name" />
          <input className="border p-2 rounded" placeholder="Category" />
          <input type="number" className="border p-2 rounded" placeholder="Price" />
          <input type="number" className="border p-2 rounded" placeholder="Stock" />

          <button className="bg-blue-600 text-white py-2 rounded-lg">
            Save Product
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AddProduct;