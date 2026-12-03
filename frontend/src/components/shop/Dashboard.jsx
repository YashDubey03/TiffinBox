
import {
  IndianRupee,
  ShoppingBag,
  Users,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle2,
  ChefHat,
  Plus,
  Eye,
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  {
    title: "Total Revenue",
    value: "₹24,580",
    change: "+12.5%",
    positive: true,
    icon: IndianRupee,
    color: "bg-green-50 text-green-700",
  },
  {
    title: "Total Orders",
    value: "186",
    change: "+8.2%",
    positive: true,
    icon: ShoppingBag,
    color: "bg-blue-50 text-blue-700",
  },
  {
    title: "Active Customers",
    value: "124",
    change: "+5.4%",
    positive: true,
    icon: Users,
    color: "bg-purple-50 text-purple-700",
  },
  {
    title: "Pending Orders",
    value: "12",
    change: "-2.1%",
    positive: false,
    icon: Clock,
    color: "bg-orange-50 text-orange-700",
  },
];

const orders = [
  { id: "#TB1025", customer: "Rahul Sharma", item: "Regular Veg Thali", amount: "₹120", status: "Preparing", time: "12:30 PM" },
  { id: "#TB1024", customer: "Priya Verma", item: "Special Thali", amount: "₹160", status: "Delivered", time: "12:15 PM" },
  { id: "#TB1023", customer: "Amit Singh", item: "Monthly Lunch Plan", amount: "₹2,499", status: "Pending", time: "11:50 AM" },
  { id: "#TB1022", customer: "Neha Jain", item: "Mini Veg Thali", amount: "₹90", status: "Delivered", time: "11:30 AM" },
];

const meals = [
  { name: "Regular Veg Thali", orders: 68, revenue: "₹8,160", percent: 85 },
  { name: "Special Thali", orders: 42, revenue: "₹6,720", percent: 65 },
  { name: "Mini Veg Thali", orders: 31, revenue: "₹2,790", percent: 45 },
];

function StatCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}>
          <Icon size={21} />
        </div>
        <span className={`flex items-center gap-1 text-xs font-bold ${item.positive ? "text-green-600" : "text-orange-600"}`}>
          {item.positive ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
          {item.change}
        </span>
      </div>

      <p className="mt-5 text-sm font-medium text-gray-500">{item.title}</p>
      <h3 className="mt-1 text-2xl font-extrabold text-gray-900">{item.value}</h3>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Preparing: "bg-blue-50 text-blue-700",
    Delivered: "bg-green-50 text-green-700",
    Pending: "bg-orange-50 text-orange-700",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-600"}`}>
      {status}
    </span>
  );
}

export default function Dashboard() {
  return (
    <div className="space-y-7">
      {/* Welcome section */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl bg-green-800 p-6 text-white sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="text-sm text-green-100">Thursday, December 3, 2026</p>
          <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">
            Welcome back, Kitchen Owner!
          </h1>
          <p className="mt-2 text-sm text-green-100">
            Here's what's happening with your kitchen today.
          </p>
        </div>

        {/* <Link
          to="/owner/menu/add"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-green-800 hover:bg-green-50"
        >
          <Plus size={18} />
          Add Food Item
        </Link> */}
      </section>

      {/* Stats */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.title} item={item} />
        ))}
      </section>

      {/* Revenue and shop status */}
      <section className="grid gap-5 xl:grid-cols-3">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-gray-900">Revenue Overview</h2>
              <p className="mt-1 text-xs text-gray-400">Sample weekly revenue</p>
            </div>
            <select className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none">
              <option>This Week</option>
              <option>This Month</option>
            </select>
          </div>

          <div className="mt-8 flex h-52 items-end justify-between gap-3">
            {[
              ["Mon", 45, "₹3.2k"],
              ["Tue", 65, "₹4.5k"],
              ["Wed", 52, "₹3.8k"],
              ["Thu", 85, "₹5.8k"],
              ["Fri", 70, "₹4.9k"],
              ["Sat", 95, "₹6.5k"],
              ["Sun", 60, "₹4.2k"],
            ].map(([day, height, amount]) => (
              <div key={day} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="hidden text-[10px] text-gray-400 sm:block">{amount}</span>
                <div
                  style={{ height: `${height}%` }}
                  className="w-full max-w-12 rounded-t-lg bg-green-600 transition hover:bg-green-700"
                />
                <span className="text-xs text-gray-400">{day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="font-bold text-gray-900">Shop Status</h2>
          <p className="mt-1 text-xs text-gray-400">Your kitchen availability</p>

          <div className="mt-6 rounded-xl bg-green-50 p-4">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle2 size={20} />
              <span className="font-bold">Shop is active</span>
            </div>
            <p className="mt-2 text-xs leading-5 text-green-800">
              Your kitchen is currently accepting customer orders.
            </p>
          </div>

          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Opening time</span>
              <span className="font-semibold text-gray-800">09:00 AM</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Closing time</span>
              <span className="font-semibold text-gray-800">10:00 PM</span>
            </div>
            <Link
              to="/owner/shop-profile"
              className="block rounded-xl border border-green-700 py-3 text-center text-sm font-bold text-green-700 hover:bg-green-50"
            >
              View Shop Profile
            </Link>
          </div>
        </div>
      </section>

      {/* Orders table */}
      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-gray-100 p-5 sm:p-6">
          <div>
            <h2 className="font-bold text-gray-900">Recent Orders</h2>
            <p className="mt-1 text-xs text-gray-400">Your latest customer orders</p>
          </div>
          <Link to="/owner/orders" className="text-sm font-bold text-green-700 hover:text-green-800">
            View all
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-gray-50 text-xs uppercase text-gray-400">
              <tr>
                <th className="px-6 py-4 font-semibold">Order ID</th>
                <th className="px-6 py-4 font-semibold">Customer</th>
                <th className="px-6 py-4 font-semibold">Item</th>
                <th className="px-6 py-4 font-semibold">Amount</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order) => (
                <tr key={order.id} className="text-sm hover:bg-gray-50">
                  <td className="px-6 py-4 font-bold text-green-700">{order.id}</td>
                  <td className="px-6 py-4 font-medium text-gray-800">{order.customer}</td>
                  <td className="px-6 py-4 text-gray-500">{order.item}</td>
                  <td className="px-6 py-4 font-semibold text-gray-800">{order.amount}</td>
                  <td className="px-6 py-4"><StatusBadge status={order.status} /></td>
                  <td className="px-6 py-4 text-gray-500">{order.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Popular food */}
      <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-gray-900">Popular Food Items</h2>
            <p className="mt-1 text-xs text-gray-400">Sample best-selling items</p>
          </div>
          <ChefHat className="text-green-700" size={22} />
        </div>

        <div className="space-y-5">
          {meals.map((meal) => (
            <div key={meal.name}>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-gray-800">{meal.name}</span>
                <span className="text-xs text-gray-500">
                  {meal.orders} orders · {meal.revenue}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                <div
                  style={{ width: `${meal.percent}%` }}
                  className="h-full rounded-full bg-green-600"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
