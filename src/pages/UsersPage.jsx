import { useEffect, useState } from "react";
import { Users, Search, Trash2, UserPlus } from "lucide-react";
import api from "../api";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const createUser = async () => {
    try {
      await api.post("/users", form);

      setForm({
        name: "",
        email: "",
        phone: "",
        address: "",
      });

      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    try {
      await api.delete(`/users/${id}`);
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name?.toLowerCase().includes(search.toLowerCase()) ||
      user.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-slate-800">
          Users Management
        </h1>

        <p className="text-slate-500 mt-2">
          Manage customer accounts and details
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-lg">
          <Users className="text-indigo-600 mb-3" size={32} />
          <p className="text-slate-500">Total Users</p>
          <h2 className="text-4xl font-bold">
            {users.length}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-lg">
          <p className="text-slate-500">Active Accounts</p>
          <h2 className="text-4xl font-bold text-green-600">
            {users.length}
          </h2>
        </div>

        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 rounded-3xl text-white">
          <p>Growth</p>
          <h2 className="text-4xl font-bold mt-2">
            +12%
          </h2>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-3xl shadow-xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <UserPlus className="text-indigo-600" />
          <h2 className="text-2xl font-bold">
            Add New User
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            className="border border-slate-300 rounded-xl p-3"
            placeholder="Full Name"
            name="name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            className="border border-slate-300 rounded-xl p-3"
            placeholder="Email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            className="border border-slate-300 rounded-xl p-3"
            placeholder="Phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
          />

          <input
            className="border border-slate-300 rounded-xl p-3"
            placeholder="Address"
            name="address"
            value={form.address}
            onChange={handleChange}
          />
        </div>

        <button
          onClick={createUser}
          className="mt-5 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold"
        >
          Add User
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-5 rounded-2xl shadow">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-4 text-slate-400"
          />

          <input
            placeholder="Search users..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full border rounded-xl py-3 pl-11 pr-4"
          />
        </div>
      </div>

      {/* User Cards */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredUsers.map((user) => (
          <div
            key={user._id}
            className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
          >
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white flex items-center justify-center text-xl font-bold">
                {user.name?.charAt(0)}
              </div>

              <div>
                <h3 className="font-bold text-lg">
                  {user.name}
                </h3>

                <p className="text-slate-500 text-sm">
                  {user.email}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2 text-slate-600">
              <p>{user.phone}</p>
              <p>{user.address}</p>
            </div>

            <button
              onClick={() => deleteUser(user._id)}
              className="mt-5 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl flex items-center justify-center gap-2"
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