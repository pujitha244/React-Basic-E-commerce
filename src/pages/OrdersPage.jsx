import { useEffect, useState } from "react";
import {
  ShoppingCart,
  Package,
  User,
  Trash2,
  PlusCircle,
  IndianRupee,
} from "lucide-react";
import api from "../api";

export default function OrdersPage() {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [form, setForm] = useState({
    userId: "",
    productId: "",
    quantity: 1,
  });

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders");
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchOrders();
    fetchUsers();
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const selectedProduct = products.find(
    (p) => p._id === form.productId
  );

  const totalPreview = selectedProduct
    ? selectedProduct.price * Number(form.quantity)
    : 0;

  const createOrder = async () => {
    try {
      if (!form.userId || !form.productId) {
        alert("Please select user and product");
        return;
      }

      const payload = {
        userId: form.userId,
        products: [
          {
            productId: form.productId,
            quantity: Number(form.quantity),
            price: selectedProduct.price,
          },
        ],
        totalAmount: totalPreview,
      };

      await api.post("/orders", payload);

      setForm({
        userId: "",
        productId: "",
        quantity: 1,
      });

      fetchOrders();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteOrder = async (id) => {
    if (!window.confirm("Delete this order?")) return;

    try {
      await api.delete(`/orders/${id}`);
      fetchOrders();
    } catch (err) {
      console.error(err);
    }
  };

  const totalRevenue = orders.reduce(
    (sum, order) => sum + order.totalAmount,
    0
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-slate-800">
          Orders Management
        </h1>

        <p className="text-slate-500 mt-2">
          Manage customer orders and sales
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-6 shadow-lg">
          <ShoppingCart
            size={32}
            className="text-indigo-600 mb-3"
          />

          <p className="text-slate-500">
            Total Orders
          </p>

          <h2 className="text-4xl font-bold">
            {orders.length}
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-lg">
          <IndianRupee
            size={32}
            className="text-emerald-600 mb-3"
          />

          <p className="text-slate-500">
            Revenue
          </p>

          <h2 className="text-3xl font-bold text-emerald-600">
            ₹{totalRevenue.toLocaleString()}
          </h2>
        </div>

        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-3xl p-6">
          <p>Order Status</p>

          <h2 className="text-4xl font-bold mt-2">
            Active
          </h2>
        </div>
      </div>

      {/* Create Order */}
      <div className="bg-white rounded-3xl p-8 shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <PlusCircle className="text-indigo-600" />

          <h2 className="text-2xl font-bold">
            Create New Order
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <select
            name="userId"
            value={form.userId}
            onChange={handleChange}
            className="border border-slate-300 rounded-xl p-3"
          >
            <option value="">
              Select Customer
            </option>

            {users.map((user) => (
              <option
                key={user._id}
                value={user._id}
              >
                {user.name}
              </option>
            ))}
          </select>

          <select
            name="productId"
            value={form.productId}
            onChange={handleChange}
            className="border border-slate-300 rounded-xl p-3"
          >
            <option value="">
              Select Product
            </option>

            {products.map((product) => (
              <option
                key={product._id}
                value={product._id}
              >
                {product.name}
              </option>
            ))}
          </select>

          <input
            type="number"
            min="1"
            name="quantity"
            value={form.quantity}
            onChange={handleChange}
            className="border border-slate-300 rounded-xl p-3"
          />
        </div>

        {/* Order Preview */}
        {selectedProduct && (
          <div className="mt-6 bg-indigo-50 border border-indigo-100 rounded-2xl p-5">
            <h3 className="font-semibold text-indigo-700 mb-3">
              Order Preview
            </h3>

            <div className="space-y-2">
              <p>
                Product:
                <span className="font-semibold ml-2">
                  {selectedProduct.name}
                </span>
              </p>

              <p>
                Price:
                <span className="font-semibold ml-2">
                  ₹{selectedProduct.price}
                </span>
              </p>

              <p>
                Quantity:
                <span className="font-semibold ml-2">
                  {form.quantity}
                </span>
              </p>

              <p className="text-xl font-bold text-indigo-700">
                Total: ₹{totalPreview}
              </p>
            </div>
          </div>
        )}

        <button
          onClick={createOrder}
          className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold"
        >
          Create Order
        </button>
      </div>

      {/* Orders Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-lg">
                  Order #
                  {order._id.slice(-6)}
                </h3>

                <p className="text-slate-500 text-sm mt-1">
                  Transaction Record
                </p>
              </div>

              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                {order.status || "Completed"}
              </span>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2 text-slate-600">
                <User size={16} />
                Customer Order
              </div>

              <div className="flex items-center gap-2 text-slate-600">
                <Package size={16} />
                Items Included
              </div>
            </div>

            <div className="mt-6">
              <p className="text-slate-500 text-sm">
                Total Amount
              </p>

              <h2 className="text-3xl font-bold text-emerald-600">
                ₹{order.totalAmount}
              </h2>
            </div>

            <button
              onClick={() =>
                deleteOrder(order._id)
              }
              className="mt-6 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl flex items-center justify-center gap-2"
            >
              <Trash2 size={16} />
              Delete Order
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}