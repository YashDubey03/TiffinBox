
import { useMemo, useState } from "react";
import {
  Search,
  Eye,
  Users,
  UserPlus,
  ShoppingBag,
  IndianRupee,
  X,
  Phone,
  Mail,
  MapPin,
  CalendarDays,
} from "lucide-react";

const initialCustomers = [
  {
    id: 1,
    name: "Rahul Sharma",
    phone: "9876543210",
    email: "rahul@example.com",
    address: "Vijay Nagar, Indore",
    orders: 18,
    spent: 4250,
    joined: "12 Nov 2026",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Verma",
    phone: "9876543211",
    email: "priya@example.com",
    address: "Palasia, Indore",
    orders: 12,
    spent: 3150,
    joined: "15 Nov 2026",
    status: "Active",
  },
  {
    id: 3,
    name: "Aman Gupta",
    phone: "9876543212",
    email: "aman@example.com",
    address: "Bhawarkua, Indore",
    orders: 8,
    spent: 1800,
    joined: "20 Nov 2026",
    status: "Active",
  },
  {
    id: 4,
    name: "Neha Jain",
    phone: "9876543213",
    email: "neha@example.com",
    address: "Rau, Indore",
    orders: 2,
    spent: 440,
    joined: "28 Nov 2026",
    status: "Inactive",
  },
  {
    id: 5,
    name: "Karan Patel",
    phone: "9876543214",
    email: "karan@example.com",
    address: "Scheme 54, Indore",
    orders: 15,
    spent: 3650,
    joined: "10 Nov 2026",
    status: "Active",
  },
];

export default function Customers() {
  const [customers] = useState(initialCustomers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const query = search.toLowerCase();

      const matchesSearch =
        customer.name.toLowerCase().includes(query) ||
        customer.phone.includes(query) ||
        customer.email.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || customer.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [customers, search, statusFilter]);

  const activeCustomers = customers.filter(
    (customer) => customer.status === "Active"
  ).length;

  const totalOrders = customers.reduce(
    (total, customer) => total + customer.orders,
    0
  );

  const totalRevenue = customers.reduce(
    (total, customer) => total + customer.spent,
    0
  );

  const newCustomers = customers.filter(
    (customer) => customer.joined === "28 Nov 2026"
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
        <p className="mt-1 text-sm text-gray-500">
          View your customers and their ordering activity.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Customers"
          value={customers.length}
          icon={<Users size={22} />}
          color="blue"
        />
        <StatCard
          title="Active Customers"
          value={activeCustomers}
          icon={<UserPlus size={22} />}
          color="green"
        />
        <StatCard
          title="Total Orders"
          value={totalOrders}
          icon={<ShoppingBag size={22} />}
          color="purple"
        />
        <StatCard
          title="Total Customer Spending"
          value={`₹${totalRevenue.toLocaleString("en-IN")}`}
          icon={<IndianRupee size={22} />}
          color="orange"
        />
      </div>

      {/* Search */}
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by customer name, phone or email..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-green-500"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
          >
            <option value="All">All Customers</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Customer Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold text-gray-900">Customer List</h2>
          <p className="mt-1 text-xs text-gray-500">
            Showing {filteredCustomers.length} of {customers.length} customers
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Orders</th>
                <th className="px-6 py-4">Total Spent</th>
                <th className="px-6 py-4">Joined</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 font-bold text-green-700">
                        {customer.name.charAt(0)}
                      </div>
                      <span className="font-semibold text-gray-800">
                        {customer.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-700">{customer.phone}</p>
                    <p className="mt-1 text-xs text-gray-400">
                      {customer.email}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-sm font-medium text-gray-700">
                    {customer.orders}
                  </td>

                  <td className="px-6 py-4 text-sm font-semibold text-gray-800">
                    ₹{customer.spent.toLocaleString("en-IN")}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {customer.joined}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        customer.status === "Active"
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => setSelectedCustomer(customer)}
                      title="View customer"
                      className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                    >
                      <Eye size={17} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredCustomers.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-sm text-gray-500">
                    No customers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Details Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <h2 className="text-lg font-bold text-gray-900">
                Customer Details
              </h2>
              <button
                onClick={() => setSelectedCustomer(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-xl font-bold text-green-700">
                  {selectedCustomer.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    {selectedCustomer.name}
                  </h3>
                  <span className="text-xs text-green-600">
                    {selectedCustomer.status} Customer
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <Detail
                  icon={<Phone size={17} />}
                  label="Phone"
                  value={selectedCustomer.phone}
                />
                <Detail
                  icon={<Mail size={17} />}
                  label="Email"
                  value={selectedCustomer.email}
                />
                <Detail
                  icon={<MapPin size={17} />}
                  label="Address"
                  value={selectedCustomer.address}
                />
                <Detail
                  icon={<CalendarDays size={17} />}
                  label="Joined"
                  value={selectedCustomer.joined}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-xs text-gray-500">Total Orders</p>
                  <p className="mt-2 text-xl font-bold text-gray-900">
                    {selectedCustomer.orders}
                  </p>
                </div>
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-xs text-gray-500">Total Spent</p>
                  <p className="mt-2 text-xl font-bold text-gray-900">
                    ₹{selectedCustomer.spent.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h2 className="mt-2 text-2xl font-bold text-gray-900">{value}</h2>
        </div>
        <div className={`rounded-xl p-3 ${colors[color]}`}>{icon}</div>
      </div>
    </div>
  );
}

function Detail({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-lg bg-gray-50 p-2 text-gray-500">{icon}</div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="mt-1 text-sm font-medium text-gray-800">{value}</p>
      </div>
    </div>
  );
}
