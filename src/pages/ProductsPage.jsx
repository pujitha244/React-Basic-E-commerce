import { useEffect, useState } from "react";
import {
  Package,
  Search,
  Trash2,
  PlusCircle,
  IndianRupee,
} from "lucide-react";
import api from "../api";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "",
    category: "",
  });

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const createProduct = async () => {
    try {
      await api.post("/products", {
        ...form,
        price: Number(form.price),
        quantity: Number(form.quantity),
      });

      setForm({
        name: "",
        description: "",
        price: "",
        quantity: "",
        category: "",
      });

      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await api.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredProducts = products.filter(
    (product) =>
      product.name
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      product.category
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  const totalInventoryValue = products.reduce(
    (sum, product) =>
      sum + product.price * product.quantity,
    0
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-slate-800">
          Product Management
        </h1>

        <p className="text-slate-500 mt-2">
          Manage inventory and stock levels
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-6 shadow-lg">
          <Package
            size={32}
            className="text-indigo-600 mb-3"
          />

          <p className="text-slate-500">
            Total Products
          </p>

          <h2 className="text-4xl font-bold">
            {products.length}
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-lg">
          <IndianRupee
            size={32}
            className="text-emerald-600 mb-3"
          />

          <p className="text-slate-500">
            Inventory Value
          </p>

          <h2 className="text-3xl font-bold text-emerald-600">
            ₹{totalInventoryValue.toLocaleString()}
          </h2>
        </div>

        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-3xl p-6">
          <p>Stock Health</p>

          <h2 className="text-4xl font-bold mt-2">
            Good
          </h2>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-3xl shadow-xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <PlusCircle className="text-indigo-600" />
          <h2 className="text-2xl font-bold">
            Add New Product
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            name="name"
            placeholder="Product Name"
            value={form.name}
            onChange={handleChange}
            className="border border-slate-300 rounded-xl p-3"
          />

          <input
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            className="border border-slate-300 rounded-xl p-3"
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            className="border border-slate-300 rounded-xl p-3"
          />

          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={form.quantity}
            onChange={handleChange}
            className="border border-slate-300 rounded-xl p-3"
          />

          <textarea
            rows="4"
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="border border-slate-300 rounded-xl p-3 md:col-span-2"
          />
        </div>

        <button
          onClick={createProduct}
          className="mt-5 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold"
        >
          Add Product
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl p-5 shadow">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-4 text-slate-400"
          />

          <input
            placeholder="Search products..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full border rounded-xl py-3 pl-11 pr-4"
          />
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product._id}
            className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
          >
            <div className="flex justify-between items-start">
              <h3 className="font-bold text-xl">
                {product.name}
              </h3>

              <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold">
                {product.category}
              </span>
            </div>

            <p className="text-slate-500 mt-3 line-clamp-3">
              {product.description}
            </p>

            <div className="mt-5 flex justify-between items-center">
              <div>
                <p className="text-slate-500 text-sm">
                  Price
                </p>

                <p className="text-2xl font-bold text-emerald-600">
                  ₹{product.price}
                </p>
              </div>

              <div>
                <p className="text-slate-500 text-sm">
                  Stock
                </p>

                <p className="font-bold">
                  {product.quantity}
                </p>
              </div>
            </div>

            <button
              onClick={() =>
                deleteProduct(product._id)
              }
              className="mt-6 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl flex items-center justify-center gap-2"
            >
              <Trash2 size={16} />
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}