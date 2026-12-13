
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Utensils,
  MapPin,
  ShieldCheck,
  Truck,
  Tag,
  X,
} from "lucide-react";

const DELIVERY_FEE = 30;
const TAX_RATE = 0.05;

function readCart() {
  try {
    const cart = JSON.parse(localStorage.getItem("tiffinbox_cart")) || [];
    return Array.isArray(cart) ? cart : [];
  } catch {
    return [];
  }
}

export default function UserCart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState(readCart);
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(false);
  const [couponMessage, setCouponMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("tiffinbox_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) =>
          total + Number(item.price || 0) * Number(item.quantity || 1),
        0
      ),
    [cartItems]
  );

  const deliveryFee = cartItems.length === 0 ? 0 : DELIVERY_FEE;
  const discount = appliedCoupon ? Math.round(subtotal * 0.1) : 0;
  const taxableAmount = Math.max(0, subtotal - discount);
  const taxes = Math.round(taxableAmount * TAX_RATE);
  const total = taxableAmount + taxes + deliveryFee;

  const updateQuantity = (id, change) => {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(1, Number(item.quantity || 1) + change) }
            : item
        )
    );
  };

  const removeItem = (id) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== id)
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(false);
    setCoupon("");
    setCouponMessage("");
  };

  const applyCoupon = () => {
    const enteredCoupon = coupon.trim().toUpperCase();

    if (enteredCoupon === "TIFFIN10") {
      setAppliedCoupon(true);
      setCouponMessage("Coupon applied! You saved 10% on your food subtotal.");
    } else {
      setAppliedCoupon(false);
      setCouponMessage("Invalid coupon. Try TIFFIN10.");
    }
  };

  const groupedItems = useMemo(() => {
    return cartItems.reduce((groups, item) => {
      const kitchen = item.kitchenName || "TiffinBox Kitchen";
      if (!groups[kitchen]) groups[kitchen] = [];
      groups[kitchen].push(item);
      return groups;
    }, {});
  }, [cartItems]);

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#f8faf7] text-gray-800">
        {/* <header className="border-b border-gray-100 bg-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <Link to="/user/dashboard" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-white">
                <Utensils size={22} />
              </div>
              <span className="text-xl font-extrabold text-gray-900">
                Tiffin<span className="text-green-600">Box</span>
              </span>
            </Link>
            <Link
              to="/user/kitchens"
              className="text-sm font-semibold text-green-700 hover:text-green-900"
            >
              Explore Kitchens
            </Link>
          </div>
        </header> */}

        <main className="mx-auto flex min-h-[75vh] max-w-7xl flex-col items-center justify-center px-4 py-16 text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-green-100 text-green-700">
            <ShoppingBag size={42} />
          </div>
          <h1 className="mt-7 text-3xl font-extrabold text-gray-900">
            Your cart is empty
          </h1>
          <p className="mt-3 max-w-md text-sm leading-7 text-gray-500">
            Looks like you haven't added any delicious meals yet. Explore
            nearby cloud kitchens and find something you love.
          </p>
          <Link
            to="/user/kitchens"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-green-700 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-green-800"
          >
            Explore Kitchens <ArrowRight size={17} />
          </Link>
          <Link
            to="/user/categories"
            className="mt-4 text-sm font-semibold text-green-700 hover:underline"
          >
            Browse Food Categories
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8faf7] text-gray-800">
      {/* Header */}
      {/* <header className="sticky top-0 z-40 border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/user/dashboard" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-white">
              <Utensils size={22} />
            </div>
            <span className="text-xl font-extrabold text-gray-900">
              Tiffin<span className="text-green-600">Box</span>
            </span>
          </Link>

          <div className="flex items-center gap-2 text-sm font-semibold text-green-700">
            <ShieldCheck size={18} />
            Secure Checkout
          </div>
        </div>
      </header> */}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          to="/user/kitchens"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-green-700"
        >
          <ArrowLeft size={17} /> Continue Shopping
        </Link>

        <div className="mb-8 mt-5">
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Your Shopping Cart
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Review your meals before moving to checkout.
          </p>
        </div>

        <div className="grid items-start gap-7 lg:grid-cols-[1fr_380px]">
          {/* Cart items */}
          <section className="space-y-5">
            {Object.entries(groupedItems).map(([kitchen, items]) => (
              <div
                key={kitchen}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
              >
                <div className="flex items-center gap-3 border-b border-gray-100 bg-gray-50 px-5 py-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-700">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h2 className="font-bold text-gray-900">{kitchen}</h2>
                    <p className="text-xs text-gray-500">
                      {items.length} {items.length === 1 ? "item" : "items"}
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-gray-100">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5"
                    >
                      <Link
                        to={`/user/food/${item.id}`}
                        className="h-24 w-full shrink-0 overflow-hidden rounded-xl bg-gray-100 sm:w-28"
                      >
                        <img
                          src={
                            item.image ||
                            "https://images.unsplash.com/photo-1547592180-85f173990554?w=500"
                          }
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>

                      <div className="min-w-0 flex-1">
                        <Link
                          to={`/user/food/${item.id}`}
                          className="font-bold text-gray-900 hover:text-green-700"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-1 text-sm text-gray-500">
                          ₹{Number(item.price).toFixed(2)} per item
                        </p>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={14} /> Remove
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
                        <div className="flex items-center gap-3 rounded-xl border border-gray-200 p-1">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="rounded-lg p-1.5 text-gray-600 hover:bg-gray-100"
                            aria-label={`Decrease ${item.name} quantity`}
                          >
                            <Minus size={15} />
                          </button>
                          <span className="min-w-5 text-center text-sm font-bold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="rounded-lg p-1.5 text-gray-600 hover:bg-gray-100"
                            aria-label={`Increase ${item.name} quantity`}
                          >
                            <Plus size={15} />
                          </button>
                        </div>

                        <p className="font-extrabold text-gray-900">
                          ₹
                          {(
                            Number(item.price) * Number(item.quantity)
                          ).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                to="/user/categories"
                className="inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-900"
              >
                <ArrowLeft size={16} /> Add more meals
              </Link>
              <button
                onClick={clearCart}
                className="inline-flex items-center gap-2 text-sm font-semibold text-red-500 hover:text-red-700"
              >
                <Trash2 size={16} /> Clear Cart
              </button>
            </div>
          </section>

          {/* Order summary */}
          <aside className="space-y-5 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-extrabold text-gray-900">
                Order Summary
              </h2>

              <div className="mt-5 flex gap-2">
                <div className="relative flex-1">
                  <Tag
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Coupon code"
                    className="w-full rounded-xl border border-gray-200 py-3 pl-9 pr-3 text-sm uppercase outline-none focus:border-green-500"
                  />
                </div>
                <button
                  onClick={applyCoupon}
                  className="rounded-xl bg-green-100 px-4 text-sm font-bold text-green-800 hover:bg-green-200"
                >
                  Apply
                </button>
              </div>

              {couponMessage && (
                <p
                  className={`mt-2 text-xs font-medium ${
                    appliedCoupon ? "text-green-700" : "text-red-500"
                  }`}
                >
                  {couponMessage}
                </p>
              )}

              {appliedCoupon && (
                <button
                  onClick={() => {
                    setAppliedCoupon(false);
                    setCoupon("");
                    setCouponMessage("Coupon removed.");
                  }}
                  className="mt-2 text-xs font-semibold text-red-500 hover:underline"
                >
                  Remove coupon
                </button>
              )}

              <div className="mt-6 space-y-3 border-b border-gray-100 pb-5 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-800">
                    ₹{subtotal.toFixed(2)}
                  </span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-green-700">
                    <span>Discount (10%)</span>
                    <span className="font-semibold">
                      -₹{discount.toFixed(2)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-gray-500">
                  <span>Delivery fee</span>
                  <span className="font-semibold text-gray-800">
                    ₹{deliveryFee.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Estimated tax (5%)</span>
                  <span className="font-semibold text-gray-800">
                    ₹{taxes.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="font-bold text-gray-900">Total</span>
                <span className="text-2xl font-extrabold text-green-700">
                  ₹{total.toFixed(2)}
                </span>
              </div>

              <button
                onClick={() => navigate("/user/checkout")}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-green-800"
              >
                Proceed to Checkout <ArrowRight size={17} />
              </button>

              <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-400">
                <ShieldCheck size={15} />
                Safe and secure checkout
              </div>
            </div>

            <div className="rounded-2xl border border-green-100 bg-green-50 p-5">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-white p-2 text-green-700">
                  <Truck size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Fresh meals, delivered
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-gray-600">
                    Your meals are prepared by local cloud kitchens and
                    delivered to your doorstep.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
