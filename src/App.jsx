import { useState } from "react";
import {
  Users,
  Package,
  ShoppingCart,
  Bell,
  Search,
} from "lucide-react";

import UsersPage from "./pages/UsersPage";
import ProductsPage from "./pages/ProductsPage";
import OrdersPage from "./pages/OrdersPage";

export default function App() {
  const [page, setPage] = useState("users");

  const navItems = [
    {
      id: "users",
      label: "Users",
      icon: Users,
    },
    {
      id: "products",
      label: "Products",
      icon: Package,
    },
    {
      id: "orders",
      label: "Orders",
      icon: ShoppingCart,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-indigo-50 to-purple-100 flex">
      {/* Sidebar */}
      <aside className="w-72 bg-slate-950 text-white shadow-2xl border-r border-slate-800 flex flex-col">
        {/* Logo */}
        <div className="p-8 border-b border-slate-800">
          <div className="h-14 w-14 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-xl font-bold">
            IP
          </div>

          <h1 className="text-2xl font-bold mt-4">
            Inventory Pro
          </h1>

          <p className="text-slate-400 text-sm mt-1">
            Admin Dashboard
          </p>
        </div>

        {/* Menu */}
        <nav className="p-4 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                onClick={() => setPage(item.id)}
                className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl mb-3 font-medium transition-all duration-300 ${
                  page === item.id
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                    : "text-slate-300 hover:bg-slate-800 hover:translate-x-1"
                }`}
              >
                <Icon size={20} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-6 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center font-bold">
              A
            </div>

            <div>
              <p className="font-semibold">
                Admin
              </p>

              <p className="text-xs text-slate-400">
                Administrator
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Top Bar */}
          <div className="bg-white rounded-3xl shadow-lg px-8 py-5 mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">
                Dashboard
              </h1>

              <p className="text-slate-500">
                Welcome back, Admin
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-4 top-3.5 text-slate-400"
                />

                <input
                  placeholder="Search..."
                  className="pl-10 pr-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <button className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center hover:bg-slate-200">
                <Bell size={18} />
              </button>

              <div className="h-12 w-12 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold">
                A
              </div>
            </div>
          </div>

          {/* Pages */}
          {page === "users" && <UsersPage />}
          {page === "products" && <ProductsPage />}
          {page === "orders" && <OrdersPage />}
        </div>
      </main>
    </div>
  );
}