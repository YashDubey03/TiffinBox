
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Package,
  MapPin,
  Phone,
  Mail,
  User,
  Store,
  CalendarDays,
  Clock,
  CreditCard,
  IndianRupee,
  CheckCircle,
  XCircle,
  Truck,
  ChefHat,
  ClipboardList,
  ShoppingBag,
  Receipt,
  Ban,
} from "lucide-react";

const initialOrders = [
  {
    id: "ORD001",
    customer: "Aarav Sharma",
    customerId: "USR001",
    email: "aarav@example.com",
    phone: "+91 9876543210",
    kitchen: "Homely Kitchen",
    kitchenId: "KIT001",
    owner: "Rahul Sharma",
    ownerPhone: "+91 9876543211",
    date: "15 Dec 2026",
    time: "12:30 PM",
    type: "One-time Order",
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    transactionId: "TXN20261215001",
    status: "Delivered",
    address: "Flat 204, Vijay Nagar, Indore, Madhya Pradesh",
    deliveryPartner: "Rohit Verma",
    deliveryPhone: "+91 9876543212",
    items: [
      { name: "Paneer Butter Masala", quantity: 2, price: 180 },
      { name: "Butter Roti", quantity: 5, price: 15 },
      { name: "Jeera Rice", quantity: 1, price: 100 },
    ],
    subtotal: 535,
    deliveryFee: 30,
    discount: 50,
    total: 515,
    notes: "Please deliver before 1 PM.",
    timeline: [
      { title: "Order Placed", time: "12:30 PM", done: true },
      { title: "Order Confirmed", time: "12:35 PM", done: true },
      { title: "Food Preparing", time: "12:45 PM", done: true },
      { title: "Out for Delivery", time: "01:05 PM", done: true },
      { title: "Delivered", time: "01:25 PM", done: true },
    ],
  },
  {
    id: "ORD002",
    customer: "Priya Singh",
    customerId: "USR002",
    email: "priya@example.com",
    phone: "+91 9876543213",
    kitchen: "Healthy Tiffins",
    kitchenId: "KIT002",
    owner: "Priya Verma",
    ownerPhone: "+91 9876543214",
    date: "15 Dec 2026",
    time: "01:15 PM",
    type: "Daily Order",
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Pending",
    transactionId: "N/A",
    status: "Preparing",
    address: "MP Nagar Zone 2, Bhopal, Madhya Pradesh",
    deliveryPartner: "Not Assigned",
    deliveryPhone: "N/A",
    items: [
      { name: "Masala Dosa", quantity: 2, price: 90 },
      { name: "Idli Sambar", quantity: 1, price: 70 },
    ],
    subtotal: 250,
    deliveryFee: 25,
    discount: 0,
    total: 275,
    notes: "Less spicy, please.",
    timeline: [
      { title: "Order Placed", time: "01:15 PM", done: true },
      { title: "Order Confirmed", time: "01:20 PM", done: true },
      { title: "Food Preparing", time: "01:30 PM", done: true },
      { title: "Out for Delivery", time: "Pending", done: false },
      { title: "Delivered", time: "Pending", done: false },
    ],
  },
  {
    id: "ORD003",
    customer: "Rahul Gupta",
    customerId: "USR003",
    email: "rahul@example.com",
    phone: "+91 9876543215",
    kitchen: "Daily Dabba",
    kitchenId: "KIT003",
    owner: "Amit Patel",
    ownerPhone: "+91 9876543216",
    date: "14 Dec 2026",
    time: "08:30 PM",
    type: "Monthly Subscription",
    paymentMethod: "Card",
    paymentStatus: "Paid",
    transactionId: "TXN20261214003",
    status: "Cancelled",
    address: "Palasia, Indore, Madhya Pradesh",
    deliveryPartner: "Not Assigned",
    deliveryPhone: "N/A",
    items: [
      { name: "Veg Thali", quantity: 2, price: 120 },
    ],
    subtotal: 240,
    deliveryFee: 20,
    discount: 20,
    total: 240,
    notes: "Customer requested cancellation.",
    timeline: [
      { title: "Order Placed", time: "08:30 PM", done: true },
      { title: "Order Confirmed", time: "08:35 PM", done: true },
      { title: "Cancelled", time: "08:45 PM", done: true },
    ],
  },
  {
    id: "ORD004",
    customer: "Neha Jain",
    customerId: "USR004",
    email: "neha@example.com",
    phone: "+91 9876543217",
    kitchen: "Maa Ki Rasoi",
    kitchenId: "KIT006",
    owner: "Pooja Jain",
    ownerPhone: "+91 9876543218",
    date: "15 Dec 2026",
    time: "02:00 PM",
    type: "One-time Order",
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    transactionId: "TXN20261215004",
    status: "Out for Delivery",
    address: "Freeganj, Ujjain, Madhya Pradesh",
    deliveryPartner: "Aman Patel",
    deliveryPhone: "+91 9876543219",
    items: [
      { name: "Gujarati Thali", quantity: 1, price: 150 },
      { name: "Gulab Jamun", quantity: 2, price: 60 },
    ],
    subtotal: 270,
    deliveryFee: 25,
    discount: 15,
    total: 280,
    notes: "Call when you arrive.",
    timeline: [
      { title: "Order Placed", time: "02:00 PM", done: true },
      { title: "Order Confirmed", time: "02:05 PM", done: true },
      { title: "Food Preparing", time: "02:15 PM", done: true },
      { title: "Out for Delivery", time: "02:40 PM", done: true },
      { title: "Delivered", time: "Pending", done: false },
    ],
  },
];

const orderStatuses = [
  "Placed",
  "Confirmed",
  "Preparing",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

const currency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value || 0);

const statusStyles = {
  Placed: "bg-blue-100 text-blue-700",
  Confirmed: "bg-indigo-100 text-indigo-700",
  Preparing: "bg-amber-100 text-amber-700",
  "Out for Delivery": "bg-purple-100 text-purple-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-lg bg-green-50 p-2 text-green-700">
        <Icon size={18} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="mt-1 break-words text-sm font-medium text-gray-800">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
}

function Section({ title, subtitle, icon: Icon, children }) {
  return (
    <section className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm md:p-6">
      <div className="mb-5 flex items-center gap-3 border-b border-gray-100 pb-4">
        <div className="rounded-lg bg-green-50 p-2.5 text-green-700">
          <Icon size={20} />
        </div>
        <div>
          <h2 className="font-bold text-gray-900">{title}</h2>
          <p className="mt-1 text-xs text-gray-500">{subtitle}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

export default function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [orders, setOrders] = useState(initialOrders);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState("");

  const order = orders.find((item) => item.id === id);

  const updateOrder = (updates) => {
    setOrders((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      )
    );
  };

  const handleStatusChange = (newStatus) => {
    if (newStatus === "Cancelled") {
      setShowCancelModal(true);
      return;
    }

    if (
      order.status === "Cancelled" ||
      order.status === "Delivered"
    ) {
      alert("This order cannot be updated.");
      return;
    }

    const titles = [
      "Order Placed",
      "Order Confirmed",
      "Food Preparing",
      "Out for Delivery",
      "Delivered",
    ];

    const statusIndex = orderStatuses.indexOf(newStatus);

    const timeline = titles.map((title, index) => ({
      title,
      time:
        index <= statusIndex
          ? index === statusIndex
            ? new Date().toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit",
              })
            : order.timeline.find((step) => step.title === title)?.time ||
              "Completed"
          : "Pending",
      done: index <= statusIndex,
    }));

    updateOrder({
      status: newStatus,
      timeline,
    });
  };

  const confirmCancellation = () => {
    if (!cancelReason.trim()) {
      alert("Please enter a cancellation reason.");
      return;
    }

    updateOrder({
      status: "Cancelled",
      cancellationReason: cancelReason.trim(),
      timeline: [
        ...order.timeline.filter((step) => step.done),
        {
          title: "Cancelled",
          time: new Date().toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
          }),
          done: true,
        },
      ],
    });

    setShowCancelModal(false);
    setCancelReason("");
  };

  if (!order) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
        <Package size={48} className="text-gray-300" />
        <h2 className="mt-4 text-xl font-bold text-gray-900">
          Order Not Found
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          No order exists with ID: {id}
        </p>
        <button
          onClick={() => navigate("/admin/orders")}
          className="mt-5 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to Orders
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-7">
      {/* Header */}
      <div className="mb-6">
        <Link
          to="/admin/orders"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-green-700"
        >
          <ArrowLeft size={17} />
          Back to All Orders
        </Link>

        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
                Order Details
              </h1>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  statusStyles[order.status] || "bg-gray-100 text-gray-600"
                }`}
              >
                {order.status}
              </span>
            </div>
            <p className="mt-2 text-sm text-gray-500">
              Order ID: {order.id} · {order.date} at {order.time}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <select
              value={order.status}
              disabled={
                order.status === "Delivered" ||
                order.status === "Cancelled"
              }
              onChange={(e) => handleStatusChange(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-green-600 disabled:opacity-60"
            >
              {orderStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            {order.status !== "Delivered" &&
              order.status !== "Cancelled" && (
                <button
                  onClick={() => setShowCancelModal(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  <Ban size={17} />
                  Cancel Order
                </button>
              )}
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          icon={IndianRupee}
          label="Order Total"
          value={currency(order.total)}
          color="bg-green-50 text-green-700"
        />
        <SummaryCard
          icon={ShoppingBag}
          label="Total Items"
          value={order.items.reduce((sum, item) => sum + item.quantity, 0)}
          color="bg-blue-50 text-blue-600"
        />
        <SummaryCard
          icon={CreditCard}
          label="Payment"
          value={order.paymentStatus}
          color="bg-purple-50 text-purple-600"
        />
        <SummaryCard
          icon={CalendarDays}
          label="Order Type"
          value={order.type}
          color="bg-orange-50 text-orange-600"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Main content */}
        <div className="space-y-6 xl:col-span-2">
          {/* Ordered items */}
          <Section
            title="Ordered Food Items"
            subtitle="Items included in this order"
            icon={ShoppingBag}
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-left">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="rounded-l-lg px-4 py-3">Food Item</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3">Quantity</th>
                    <th className="rounded-r-lg px-4 py-3 text-right">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {order.items.map((item, index) => (
                    <tr key={index}>
                      <td className="px-4 py-4 text-sm font-medium text-gray-800">
                        {item.name}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600">
                        {currency(item.price)}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600">
                        {item.quantity}
                      </td>
                      <td className="px-4 py-4 text-right text-sm font-semibold text-gray-800">
                        {currency(item.price * item.quantity)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Price breakdown */}
            <div className="ml-auto mt-6 max-w-sm space-y-3 border-t border-gray-100 pt-5">
              <PriceRow label="Subtotal" value={currency(order.subtotal)} />
              <PriceRow
                label="Delivery Fee"
                value={currency(order.deliveryFee)}
              />
              <PriceRow
                label="Discount"
                value={`-${currency(order.discount)}`}
                green
              />
              <div className="flex justify-between border-t border-gray-200 pt-3">
                <span className="font-bold text-gray-900">Grand Total</span>
                <span className="text-lg font-bold text-green-700">
                  {currency(order.total)}
                </span>
              </div>
            </div>
          </Section>

          {/* Customer details */}
          <Section
            title="Customer Information"
            subtitle="Details of the person who placed the order"
            icon={User}
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <InfoItem icon={User} label="Customer Name" value={order.customer} />
              <InfoItem icon={Package} label="Customer ID" value={order.customerId} />
              <InfoItem icon={Mail} label="Email Address" value={order.email} />
              <InfoItem icon={Phone} label="Phone Number" value={order.phone} />
            </div>
          </Section>

          {/* Kitchen details */}
          <Section
            title="Cloud Kitchen Information"
            subtitle="Kitchen responsible for preparing this order"
            icon={Store}
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <InfoItem icon={Store} label="Kitchen Name" value={order.kitchen} />
              <InfoItem icon={Package} label="Kitchen ID" value={order.kitchenId} />
              <InfoItem icon={User} label="Kitchen Owner" value={order.owner} />
              <InfoItem icon={Phone} label="Owner Phone" value={order.ownerPhone} />
            </div>
          </Section>

          {/* Delivery */}
          <Section
            title="Delivery Information"
            subtitle="Delivery address and assigned delivery partner"
            icon={Truck}
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <InfoItem
                icon={MapPin}
                label="Delivery Address"
                value={order.address}
              />
              <InfoItem
                icon={User}
                label="Delivery Partner"
                value={order.deliveryPartner}
              />
              <InfoItem
                icon={Phone}
                label="Delivery Contact"
                value={order.deliveryPhone}
              />
              <InfoItem
                icon={Clock}
                label="Order Time"
                value={`${order.date}, ${order.time}`}
              />
            </div>

            {order.notes && (
              <div className="mt-5 rounded-lg bg-amber-50 p-4">
                <p className="text-xs font-semibold text-amber-800">
                  Customer Instructions
                </p>
                <p className="mt-1 text-sm text-amber-900">{order.notes}</p>
              </div>
            )}
          </Section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Timeline */}
          <Section
            title="Order Timeline"
            subtitle="Order processing history"
            icon={ClipboardList}
          >
            <div className="space-y-5">
              {order.timeline.map((step, index) => (
                <div key={`${step.title}-${index}`} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full ${
                        step.done
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {step.done ? (
                        <CheckCircle size={17} />
                      ) : (
                        <Clock size={17} />
                      )}
                    </div>
                    {index !== order.timeline.length - 1 && (
                      <div className="mt-1 h-8 w-0.5 bg-gray-200" />
                    )}
                  </div>

                  <div className="pt-1">
                    <p
                      className={`text-sm font-semibold ${
                        step.done ? "text-gray-900" : "text-gray-400"
                      }`}
                    >
                      {step.title}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">{step.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* Payment details */}
          <Section
            title="Payment Information"
            subtitle="Transaction and payment details"
            icon={CreditCard}
          >
            <div className="space-y-5">
              <InfoItem
                icon={CreditCard}
                label="Payment Method"
                value={order.paymentMethod}
              />
              <InfoItem
                icon={Receipt}
                label="Transaction ID"
                value={order.transactionId}
              />

              <div className="rounded-lg bg-gray-50 p-4">
                <p className="text-xs text-gray-500">Payment Status</p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      order.paymentStatus === "Paid"
                        ? "bg-green-100 text-green-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {order.paymentStatus}
                  </span>

                  {order.paymentStatus !== "Paid" &&
                    order.paymentMethod !== "Cash on Delivery" && (
                      <button
                        onClick={() => {
                          updateOrder({ paymentStatus: "Paid" });
                        }}
                        className="text-xs font-semibold text-green-700 hover:underline"
                      >
                        Mark Paid
                      </button>
                    )}
                </div>
              </div>

              {order.paymentMethod === "Cash on Delivery" &&
                order.paymentStatus !== "Paid" && (
                  <button
                    onClick={() => updateOrder({ paymentStatus: "Paid" })}
                    className="w-full rounded-lg bg-green-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
                  >
                    Mark COD Payment Received
                  </button>
                )}
            </div>
          </Section>

          {/* Order metadata */}
          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <h3 className="font-bold text-gray-900">Order Summary</h3>
            <div className="mt-4 space-y-3 text-sm">
              <PriceRow label="Order ID" value={order.id} />
              <PriceRow label="Order Date" value={order.date} />
              <PriceRow label="Order Time" value={order.time} />
              <PriceRow label="Order Type" value={order.type} />
            </div>
          </div>
        </div>
      </div>

      {/* Cancel modal */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-full bg-red-50 p-3 text-red-600">
                <XCircle size={23} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Cancel Order
                </h3>
                <p className="text-sm text-gray-500">{order.id}</p>
              </div>
            </div>

            <label className="mb-2 block text-sm font-medium text-gray-700">
              Cancellation Reason *
            </label>
            <textarea
              rows={4}
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              placeholder="Enter the reason for cancellation..."
              className="w-full rounded-lg border border-gray-200 p-3 text-sm outline-none focus:border-green-600"
            />

            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowCancelModal(false);
                  setCancelReason("");
                }}
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600"
              >
                Keep Order
              </button>
              <button
                onClick={confirmCancellation}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({ icon: Icon, label, value, color }) {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className={`mb-3 inline-flex rounded-lg p-3 ${color}`}>
        <Icon size={21} />
      </div>
      <p className="text-sm text-gray-500">{label}</p>
      <h3 className="mt-1 text-xl font-bold text-gray-900">{value}</h3>
    </div>
  );
}

function PriceRow({ label, value, green = false }) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span className="text-gray-500">{label}</span>
      <span
        className={`break-all text-right font-medium ${
          green ? "text-green-700" : "text-gray-800"
        }`}
      >
        {value}
      </span>
    </div>
  );
}
