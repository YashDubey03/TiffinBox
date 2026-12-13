
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Plus,
  ShoppingBag,
  CreditCard,
  Wallet,
  Banknote,
  CheckCircle2,
  ShieldCheck,
  Tag,
  Minus,
  X,
  Utensils,
  Truck,
} from "lucide-react";

const CART_KEY = "tiffinbox_cart";
const ADDRESS_KEY = "tiffinbox_addresses";
const ORDER_KEY = "tiffinbox_orders";

const DELIVERY_FEE = 30;
const TAX_RATE = 0.05;

export default function UserCheckout() {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    try {
      const savedCart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      const savedAddresses = JSON.parse(
        localStorage.getItem(ADDRESS_KEY) || "[]"
      );

      setCart(Array.isArray(savedCart) ? savedCart : []);
      setAddresses(Array.isArray(savedAddresses) ? savedAddresses : []);

      const defaultAddress = savedAddresses.find(
        (address) => address.isDefault
      );

      if (defaultAddress) {
        setSelectedAddress(defaultAddress.id);
      } else if (savedAddresses.length > 0) {
        setSelectedAddress(savedAddresses[0].id);
      }
    } catch {
      setCart([]);
      setAddresses([]);
    }
  }, []);

  const selectedAddressData = addresses.find(
    (address) => address.id === selectedAddress
  );

  const subtotal = useMemo(
    () =>
      cart.reduce(
        (total, item) =>
          total + Number(item.price || 0) * Number(item.quantity || 1),
        0
      ),
    [cart]
  );

  const deliveryFee = cart.length > 0 ? DELIVERY_FEE : 0;
  const tax = Math.round(subtotal * TAX_RATE);
  const total = Math.max(0, subtotal + deliveryFee + tax - discount);

  const updateQuantity = (id, change) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, Number(item.quantity || 1) + change),
            }
          : item
      );

    setCart(updatedCart);
    localStorage.setItem(CART_KEY, JSON.stringify(updatedCart));
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem(CART_KEY, JSON.stringify(updatedCart));
    setDiscount(0);
    setCoupon("");
    setCouponMessage("");
  };

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "TIFFIN10") {
      const amount = Math.round(subtotal * 0.1);

      setDiscount(amount);
      setCouponMessage(`Coupon applied! You saved ₹${amount}.`);
    } else {
      setDiscount(0);
      setCouponMessage("Invalid coupon code. Try TIFFIN10.");
    }
  };

  const placeOrder = () => {
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    if (!selectedAddressData) {
      alert("Please select a delivery address.");
      return;
    }

    setPlacingOrder(true);

    const orderId = `TB${Date.now().toString().slice(-8)}`;

    const newOrder = {
      id: orderId,
      orderId,
      items: cart,
      address: selectedAddressData,
      paymentMethod,
      paymentStatus:
        paymentMethod === "COD" ? "Pay on delivery" : "Demo payment - not charged",
      subtotal,
      deliveryFee,
      tax,
      discount,
      total,
      status: "Confirmed",
      createdAt: new Date().toISOString(),
    };

    try {
      const previousOrders = JSON.parse(
        localStorage.getItem(ORDER_KEY) || "[]"
      );

      const orders = Array.isArray(previousOrders) ? previousOrders : [];

      localStorage.setItem(
        ORDER_KEY,
        JSON.stringify([newOrder, ...orders])
      );

      localStorage.setItem(CART_KEY, "[]");

      setCart([]);
      setOrderPlaced(true);

      setTimeout(() => {
        navigate("/user/orders");
      }, 1800);
    } catch {
      alert("Unable to save your order. Please try again.");
    } finally {
      setPlacingOrder(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
            <CheckCircle2 size={44} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            Order Placed Successfully!
          </h1>
          <p className="mt-3 text-sm leading-6 text-gray-500">
            Your demo order has been saved. Redirecting you to My Orders...
          </p>
          <div className="mt-6 flex justify-center">
            <span className="animate-pulse text-sm font-semibold text-green-600">
              Please wait...
            </span>
          </div>
        </div>
      </div>
    );
  }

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

          <div className="flex items-center gap-2 text-sm font-semibold text-green-700">
            <ShieldCheck size={18} />
            Secure Checkout
          </div>
        </div>
      </header> */}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          to="/user/cart"
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-green-600"
        >
          <ArrowLeft size={17} />
          Back to Cart
        </Link>

        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-green-600">
            Cart / Checkout
          </p>
          <h1 className="text-3xl font-bold text-gray-900">
            Checkout
          </h1>
          <p className="mt-2 text-gray-500">
            Confirm your delivery details and place your order.
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-2xl border border-gray-100 bg-white px-6 py-16 text-center">
            <ShoppingBag
              size={48}
              className="mx-auto mb-4 text-gray-300"
            />
            <h2 className="text-xl font-bold text-gray-900">
              Your cart is empty
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Add some delicious meals before proceeding to checkout.
            </p>
            <Link
              to="/user/categories"
              className="mt-6 inline-flex rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white hover:bg-green-700"
            >
              Explore Food
            </Link>
          </div>
        ) : (
          <div className="grid items-start gap-7 lg:grid-cols-3">
            <div className="space-y-7 lg:col-span-2">
              {/* Delivery Address */}
              <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-green-50 p-3 text-green-600">
                      <MapPin size={22} />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-gray-900">
                        Delivery Address
                      </h2>
                      <p className="text-sm text-gray-500">
                        Where should we deliver your food?
                      </p>
                    </div>
                  </div>

                  <Link
                    to="/user/addresses"
                    className="flex items-center gap-1 text-sm font-semibold text-green-700 hover:text-green-800"
                  >
                    <Plus size={17} />
                    Manage Addresses
                  </Link>
                </div>

                {addresses.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-gray-300 p-6 text-center">
                    <MapPin
                      size={30}
                      className="mx-auto mb-3 text-gray-400"
                    />
                    <p className="font-semibold text-gray-800">
                      No saved address found
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Add a delivery address to continue.
                    </p>
                    <Link
                      to="/user/addresses"
                      className="mt-4 inline-flex rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
                    >
                      Add Delivery Address
                    </Link>
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {addresses.map((address) => (
                      <button
                        key={address.id}
                        type="button"
                        onClick={() => setSelectedAddress(address.id)}
                        className={`rounded-xl border p-4 text-left transition ${
                          selectedAddress === address.id
                            ? "border-green-600 bg-green-50 ring-1 ring-green-600"
                            : "border-gray-200 hover:border-green-300"
                        }`}
                      >
                        <div className="mb-3 flex items-center justify-between">
                          <span className="font-bold text-gray-900">
                            {address.type}
                          </span>
                          {selectedAddress === address.id && (
                            <CheckCircle2
                              size={19}
                              className="text-green-600"
                            />
                          )}
                        </div>

                        <p className="text-sm font-semibold text-gray-800">
                          {address.name}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-gray-500">
                          {address.house}, {address.area}, {address.city},{" "}
                          {address.state} - {address.pincode}
                        </p>
                        <p className="mt-2 text-xs text-gray-500">
                          {address.phone}
                        </p>

                        {address.isDefault && (
                          <span className="mt-3 inline-block rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700">
                            Default Address
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </section>

              {/* Order Items */}
              <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-xl bg-green-50 p-3 text-green-600">
                    <Utensils size={22} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">
                      Your Order
                    </h2>
                    <p className="text-sm text-gray-500">
                      {cart.length} different item(s) in your cart
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center gap-4 border-b border-gray-100 pb-5 last:border-0 last:pb-0"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 rounded-xl bg-gray-100 object-cover"
                      />

                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-gray-900">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-xs text-gray-500">
                          {item.kitchenName || "TiffinBox Kitchen"}
                        </p>
                        <p className="mt-2 font-bold text-green-700">
                          ₹{Number(item.price || 0) * Number(item.quantity || 1)}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 rounded-lg border border-gray-200 px-2 py-1.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="text-gray-600 hover:text-green-600"
                        >
                          <Minus size={15} />
                        </button>
                        <span className="min-w-4 text-center text-sm font-semibold">
                          {item.quantity || 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="text-gray-600 hover:text-green-600"
                        >
                          <Plus size={15} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
                        aria-label={`Remove ${item.name}`}
                      >
                        <X size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {/* Payment Method */}
              <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-gray-900">
                  Payment Method
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Choose how you want to pay.
                </p>

                <div className="mt-5 space-y-3">
                  {[
                    {
                      id: "COD",
                      title: "Cash on Delivery",
                      description: "Pay when your order arrives",
                      icon: Banknote,
                    },
                    {
                      id: "UPI",
                      title: "UPI Payment",
                      description: "Google Pay, PhonePe, Paytm",
                      icon: Wallet,
                    },
                    {
                      id: "CARD",
                      title: "Credit / Debit Card",
                      description: "Visa, Mastercard and other cards",
                      icon: CreditCard,
                    },
                  ].map((method) => {
                    const Icon = method.icon;

                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
                          paymentMethod === method.id
                            ? "border-green-600 bg-green-50"
                            : "border-gray-200 hover:border-green-300"
                        }`}
                      >
                        <div className="rounded-xl bg-white p-3 text-green-600">
                          <Icon size={22} />
                        </div>

                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">
                            {method.title}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            {method.description}
                          </p>
                        </div>

                        <span
                          className={`h-5 w-5 rounded-full border-2 ${
                            paymentMethod === method.id
                              ? "border-green-600 bg-green-600 ring-2 ring-green-100"
                              : "border-gray-300"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {paymentMethod !== "COD" && (
                  <p className="mt-4 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                    Online payments are currently in demo mode. No real
                    payment will be processed.
                  </p>
                )}
              </section>
            </div>

            {/* Price Summary */}
            <aside className="space-y-5 lg:sticky lg:top-24">
              <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-gray-900">
                  Price Details
                </h2>

                <div className="mt-5 flex gap-2">
                  <input
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Enter coupon code"
                    className="min-w-0 flex-1 rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-600"
                  />
                  <button
                    type="button"
                    onClick={applyCoupon}
                    className="rounded-xl bg-green-600 px-4 text-sm font-semibold text-white hover:bg-green-700"
                  >
                    Apply
                  </button>
                </div>

                {couponMessage && (
                  <p className={`mt-2 text-xs ${
                    discount > 0 ? "text-green-700" : "text-red-600"
                  }`}>
                    {couponMessage}
                  </p>
                )}

                <div className="mt-6 space-y-4 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span className="flex items-center gap-2">
                      <Truck size={15} />
                      Delivery Fee
                    </span>
                    <span>₹{deliveryFee}</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Estimated Tax (5%)</span>
                    <span>₹{tax}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-green-700">
                      <span className="flex items-center gap-2">
                        <Tag size={15} />
                        Coupon Discount
                      </span>
                      <span>-₹{discount}</span>
                    </div>
                  )}
                </div>

                <div className="my-5 border-t border-dashed border-gray-200" />

                <div className="flex justify-between text-base font-bold text-gray-900">
                  <span>Total Amount</span>
                  <span className="text-green-700">₹{total}</span>
                </div>

                <button
                  type="button"
                  onClick={placeOrder}
                  disabled={
                    placingOrder ||
                    cart.length === 0 ||
                    !selectedAddressData
                  }
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-4 text-sm font-bold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-300"
                >
                  <ShoppingBag size={18} />
                  {placingOrder ? "Placing Order..." : `Place Order · ₹${total}`}
                </button>

                {!selectedAddressData && (
                  <p className="mt-3 text-center text-xs text-red-600">
                    Select a delivery address to place your order.
                  </p>
                )}

                <div className="mt-5 flex items-start gap-2 text-xs leading-5 text-gray-500">
                  <ShieldCheck
                    size={17}
                    className="mt-0.5 shrink-0 text-green-600"
                  />
                  Your order details are saved locally in this demo.
                </div>
              </section>

              <div className="rounded-2xl border border-green-100 bg-green-50 p-5">
                <div className="flex items-center gap-3">
                  <Truck className="text-green-700" size={23} />
                  <h3 className="font-bold text-green-900">
                    Fresh food, delivered
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-6 text-green-800">
                  Your meals will be prepared by the selected cloud kitchen.
                  Delivery details shown here are demonstration data.
                </p>
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
