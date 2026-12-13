
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Search,
  Package,
  Clock,
  CheckCircle2,
  Truck,
  XCircle,
  ChevronRight,
  MapPin,
  CalendarDays,
  IndianRupee,
  RefreshCw,
  Star,
  Utensils,
  ArrowLeft,
  Filter,
  X,
} from "lucide-react";

const ORDERS_KEY = "tiffinbox_user_orders";
const CART_KEY = "tiffinbox_cart";

const initialOrders = [
  {
    id: "TB1025",
    kitchenId: "1",
    kitchenName: "Maa Ka Kitchen",
    date: "2026-12-05",
    status: "Preparing",
    paymentMethod: "Online Payment",
    paymentStatus: "Paid",
    items: [
      {
        id: "101",
        name: "Homestyle Veg Thali",
        price: 149,
        quantity: 2,
        image:
          "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500",
      },
    ],
    subtotal: 298,
    deliveryFee: 30,
    tax: 15,
    total: 343,
    address: "Your saved delivery address",
    estimatedDelivery: "12:45 PM - 1:15 PM",
  },
  {
    id: "TB1024",
    kitchenId: "3",
    kitchenName: "South Spice Kitchen",
    date: "2026-12-04",
    status: "Delivered",
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Paid",
    items: [
      {
        id: "102",
        name: "Masala Dosa",
        price: 89,
        quantity: 2,
        image:
          "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500",
      },
      {
        id: "105",
        name: "Dal Tadka Rice",
        price: 99,
        quantity: 1,
        image:
          "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500",
      },
    ],
    subtotal: 277,
    deliveryFee: 30,
    tax: 14,
    total: 321,
    address: "Your saved delivery address",
    estimatedDelivery: "Delivered at 1:20 PM",
  },
  {
    id: "TB1023",
    kitchenId: "2",
    kitchenName: "Healthy Bites",
    date: "2026-12-03",
    status: "Out for Delivery",
    paymentMethod: "Online Payment",
    paymentStatus: "Paid",
    items: [
      {
        id: "103",
        name: "Protein Power Bowl",
        price: 179,
        quantity: 1,
        image:
          "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500",
      },
    ],
    subtotal: 179,
    deliveryFee: 30,
    tax: 9,
    total: 218,
    address: "Your saved delivery address",
    estimatedDelivery: "12:30 PM - 1:00 PM",
  },
  {
    id: "TB1022",
    kitchenId: "5",
    kitchenName: "The Punjabi Tadka",
    date: "2026-12-02",
    status: "Cancelled",
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Not Paid",
    items: [
      {
        id: "107",
        name: "Chole Bhature",
        price: 119,
        quantity: 1,
        image:
          "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500",
      },
    ],
    subtotal: 119,
    deliveryFee: 30,
    tax: 6,
    total: 155,
    address: "Your saved delivery address",
    estimatedDelivery: "",
  },
];

const statusFilters = [
  "All",
  "Pending",
  "Confirmed",
  "Preparing",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

const statusStyles = {
  Pending: "bg-yellow-50 text-yellow-700",
  Confirmed: "bg-blue-50 text-blue-700",
  Preparing: "bg-orange-50 text-orange-700",
  "Out for Delivery": "bg-purple-50 text-purple-700",
  Delivered: "bg-green-50 text-green-700",
  Cancelled: "bg-red-50 text-red-700",
};

const statusIcons = {
  Pending: Clock,
  Confirmed: CheckCircle2,
  Preparing: Utensils,
  "Out for Delivery": Truck,
  Delivered: Package,
  Cancelled: XCircle,
};

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default function UserOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(ORDERS_KEY);

    if (saved) {
      try {
        setOrders(JSON.parse(saved));
      } catch {
        setOrders(initialOrders);
      }
    } else {
      setOrders(initialOrders);
      localStorage.setItem(ORDERS_KEY, JSON.stringify(initialOrders));
    }
  }, []);

  const saveOrders = (updated) => {
    setOrders(updated);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
  };

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesFilter =
        activeFilter === "All" || order.status === activeFilter;

      const searchText = search.toLowerCase();

      const matchesSearch =
        order.id.toLowerCase().includes(searchText) ||
        order.kitchenName.toLowerCase().includes(searchText) ||
        order.items.some((item) =>
          item.name.toLowerCase().includes(searchText)
        );

      return matchesFilter && matchesSearch;
    });
  }, [orders, activeFilter, search]);

  const counts = useMemo(() => {
    const result = { All: orders.length };

    statusFilters.slice(1).forEach((status) => {
      result[status] = orders.filter(
        (order) => order.status === status
      ).length;
    });

    return result;
  }, [orders]);

  const activeOrders = orders.filter((order) =>
    ["Pending", "Confirmed", "Preparing", "Out for Delivery"].includes(
      order.status
    )
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  const totalSpent = orders
    .filter((order) => order.status === "Delivered")
    .reduce((sum, order) => sum + order.total, 0);

  const cancelOrder = (orderId) => {
    const confirmed = window.confirm(
      `Are you sure you want to cancel order ${orderId}?`
    );

    if (!confirmed) return;

    const updated = orders.map((order) =>
      order.id === orderId && order.status === "Pending"
        ? { ...order, status: "Cancelled" }
        : order
    );

    saveOrders(updated);
    setMessage(`Order ${orderId} has been cancelled.`);
  };

  const reorder = (order) => {
    const savedCart = localStorage.getItem(CART_KEY);

    let cart = [];

    try {
      cart = savedCart ? JSON.parse(savedCart) : [];
    } catch {
      cart = [];
    }

    order.items.forEach((item) => {
      const existing = cart.find(
        (cartItem) => String(cartItem.id) === String(item.id)
      );

      if (existing) {
        existing.quantity += item.quantity;
      } else {
        cart.push({
          id: item.id,
          name: item.name,
          price: item.price,
          image: item.image,
          quantity: item.quantity,
          kitchenId: order.kitchenId,
          kitchenName: order.kitchenName,
        });
      }
    });

    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    navigate("/user/cart");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      {/* <header className="sticky top-0 z-30 border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/user/dashboard" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-xl text-white">
              🍱
            </div>
            <span className="text-xl font-bold text-gray-900">
              Tiffin<span className="text-green-600">Box</span>
            </span>
          </Link>

          <Link
            to="/user/dashboard"
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-green-600"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>
        </div>
      </header> */}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-green-600">
            My Account / Orders
          </p>

          <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>

          <p className="mt-2 text-gray-500">
            Track your meals, check order details and reorder your favourites.
          </p>
        </div>

        {message && (
          <div className="mb-6 flex items-center justify-between rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={17} />
              {message}
            </span>
            <button onClick={() => setMessage("")} aria-label="Dismiss">
              <X size={17} />
            </button>
          </div>
        )}

        {/* Statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Total Orders</p>
              <ShoppingBag className="text-green-600" size={22} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              {orders.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Active Orders</p>
              <Truck className="text-blue-600" size={22} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              {activeOrders}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Delivered</p>
              <CheckCircle2 className="text-green-600" size={22} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              {deliveredOrders}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Total Spent</p>
              <IndianRupee className="text-orange-500" size={22} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              ₹{totalSpent.toLocaleString("en-IN")}
            </h2>
            <p className="mt-1 text-xs text-gray-400">
              Delivered orders only
            </p>
          </div>
        </div>

        {/* Active order highlight */}
        {orders.some((order) =>
          ["Pending", "Confirmed", "Preparing", "Out for Delivery"].includes(
            order.status
          )
        ) && (
          <section className="mb-8 rounded-2xl border border-green-100 bg-green-50 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-white p-3 text-green-600">
                  <Truck size={24} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-green-700">
                    Your order is in progress
                  </p>
                  <h2 className="mt-1 font-bold text-gray-900">
                    {orders.find((order) =>
                      ["Pending", "Confirmed", "Preparing", "Out for Delivery"].includes(
                        order.status
                      )
                    )?.id}
                  </h2>
                  <p className="mt-1 text-sm text-gray-600">
                    Follow your order status and delivery updates.
                  </p>
                </div>
              </div>

              <Link
                to={`/user/orders/${
                  orders.find((order) =>
                    ["Pending", "Confirmed", "Preparing", "Out for Delivery"].includes(
                      order.status
                    )
                  )?.id
                }/track`}
                className="rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
              >
                Track Order
              </Link>
            </div>
          </section>
        )}

        {/* Search and filters */}
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Order History
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  {filteredOrders.length} orders found
                </p>
              </div>

              <div className="relative w-full sm:max-w-xs">
                <Search
                  size={18}
                  className="absolute left-3 top-3.5 text-gray-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search order, kitchen or food..."
                  className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />
              </div>
            </div>

            <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
              {statusFilters.map((status) => (
                <button
                  key={status}
                  onClick={() => setActiveFilter(status)}
                  className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    activeFilter === status
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-green-50 hover:text-green-700"
                  }`}
                >
                  {status}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      activeFilter === status
                        ? "bg-white/20 text-white"
                        : "bg-white text-gray-500"
                    }`}
                  >
                    {counts[status]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Orders list */}
          {filteredOrders.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-600">
                <Package size={30} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">
                No orders found
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Try another filter or search term.
              </p>
              <Link
                to="/user/kitchens"
                className="mt-5 inline-flex rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
              >
                Explore Kitchens
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {filteredOrders.map((order) => {
                const StatusIcon = statusIcons[order.status] || Clock;

                return (
                  <article key={order.id} className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="font-bold text-gray-900">
                            Order #{order.id}
                          </h3>
                          <span
                            className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ${
                              statusStyles[order.status] ||
                              "bg-gray-100 text-gray-600"
                            }`}
                          >
                            <StatusIcon size={13} />
                            {order.status}
                          </span>
                        </div>

                        <div className="mt-2 flex flex-wrap gap-4 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <CalendarDays size={14} />
                            {formatDate(order.date)}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin size={14} />
                            {order.kitchenName}
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-xs text-gray-400">Order Total</p>
                        <p className="mt-1 text-xl font-bold text-gray-900">
                          ₹{order.total}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
                      <div className="flex -space-x-3">
                        {order.items.slice(0, 3).map((item) => (
                          <img
                            key={item.id}
                            src={item.image}
                            alt={item.name}
                            className="h-14 w-14 rounded-xl border-2 border-white object-cover"
                          />
                        ))}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-gray-800">
                          {order.items.map((item) => item.name).join(", ")}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {order.items.reduce(
                            (total, item) => total + item.quantity,
                            0
                          )}{" "}
                          items · {order.paymentMethod} ·{" "}
                          <span
                            className={
                              order.paymentStatus === "Paid"
                                ? "font-semibold text-green-700"
                                : "font-semibold text-red-600"
                            }
                          >
                            {order.paymentStatus}
                          </span>
                        </p>
                      </div>
                    </div>

                    {order.status !== "Cancelled" && (
                      <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
                        <Clock size={14} className="text-green-600" />
                        {order.status === "Delivered"
                          ? order.estimatedDelivery
                          : `Estimated delivery: ${order.estimatedDelivery}`}
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
                      <div className="flex flex-wrap gap-4">
                        <Link
                          to={`/user/orders/${order.id}`}
                          className="flex items-center gap-1 text-sm font-semibold text-green-700 hover:text-green-800"
                        >
                          View Details
                          <ChevronRight size={16} />
                        </Link>

                        {order.status !== "Delivered" &&
                          order.status !== "Cancelled" && (
                            <Link
                              to={`/user/orders/${order.id}/track`}
                              className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
                            >
                              <Truck size={15} />
                              Track Order
                            </Link>
                          )}

                        {order.status === "Delivered" && (
                          <Link
                            to="/user/reviews"
                            className="flex items-center gap-1 text-sm font-semibold text-orange-600 hover:text-orange-700"
                          >
                            <Star size={15} />
                            Write Review
                          </Link>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-3">
                        {order.status === "Pending" && (
                          <button
                            onClick={() => cancelOrder(order.id)}
                            className="text-sm font-semibold text-red-500 hover:text-red-700"
                          >
                            Cancel Order
                          </button>
                        )}

                        {order.status === "Delivered" && (
                          <button
                            onClick={() => reorder(order)}
                            className="flex items-center gap-2 rounded-lg border border-green-200 px-4 py-2 text-xs font-semibold text-green-700 hover:bg-green-50"
                          >
                            <RefreshCw size={14} />
                            Reorder
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Explore more */}
        <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-2xl border border-green-100 bg-green-50 p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-bold text-green-900">
              Craving something delicious?
            </h3>
            <p className="mt-1 text-sm text-green-800">
              Discover more homemade meals from cloud kitchens near you.
            </p>
          </div>

          <Link
            to="/user/kitchens"
            className="rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
          >
            Explore Kitchens
          </Link>
        </div>
      </main>
    </div>
  );
}
