
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Clock,
  HelpCircle,
  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  Ticket,
  Utensils,
  X,
  CheckCircle2,
  Headphones,
} from "lucide-react";

const faqs = [
  {
    id: 1,
    category: "Orders",
    question: "How can I place an order on TiffinBox?",
    answer:
      "Explore cloud kitchens, choose your favourite meals, add them to your cart and proceed to checkout. Select your delivery address and preferred payment method to complete the demo order flow.",
  },
  {
    id: 2,
    category: "Orders",
    question: "Can I cancel an order after placing it?",
    answer:
      "Cancellation availability depends on the order status. Open My Orders, select the order and check whether a cancellation option is available. This demo page does not process real cancellations.",
  },
  {
    id: 3,
    category: "Orders",
    question: "Where can I see my order status?",
    answer:
      "Visit My Orders to see your orders. Open an order to view its details and use the tracking page to see the delivery progress.",
  },
  {
    id: 4,
    category: "Payments",
    question: "Which payment methods are supported?",
    answer:
      "TiffinBox is designed to support online payments and Cash on Delivery. Available payment options will depend on the checkout configuration.",
  },
  {
    id: 5,
    category: "Payments",
    question: "What should I do if my payment fails?",
    answer:
      "Check your payment status before trying again. If money was deducted but the order was not confirmed, keep the transaction details and contact support.",
  },
  {
    id: 6,
    category: "Delivery",
    question: "How can I track my delivery?",
    answer:
      "Open My Orders, select your active order and choose Track Order to view the delivery status. Live tracking will require delivery-service integration.",
  },
  {
    id: 7,
    category: "Delivery",
    question: "Can I change my delivery address?",
    answer:
      "You can manage saved addresses from the Addresses section. For an order that has already been placed, contact support to check whether the address can still be changed.",
  },
  {
    id: 8,
    category: "Meal Plans",
    question: "How do weekly and monthly meal plans work?",
    answer:
      "Browse Meal Plans, select a plan that suits your routine and review its meals, schedule and price before subscribing. Subscription processing will be connected later.",
  },
  {
    id: 9,
    category: "Meal Plans",
    question: "Can I pause or cancel my subscription?",
    answer:
      "Open My Subscriptions and select your active plan to review its available actions. Actual pause and cancellation rules will depend on the plan configuration.",
  },
  {
    id: 10,
    category: "Account",
    question: "How can I update my profile?",
    answer:
      "Visit My Profile to update your personal information and use Settings to manage your preferences.",
  },
  {
    id: 11,
    category: "Account",
    question: "How can I change my password?",
    answer:
      "Open Settings and use the Change Password section. Secure password updates will require backend authentication.",
  },
];

const categories = [
  "All Topics",
  "Orders",
  "Payments",
  "Delivery",
  "Meal Plans",
  "Account",
];

const initialTickets = [
  {
    id: "TB-1001",
    subject: "Example: Order status query",
    category: "Orders",
    status: "Resolved",
    date: "Demo ticket",
  },
];

export default function UserSupport() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Topics");
  const [openFaq, setOpenFaq] = useState(1);
  const [showTicketForm, setShowTicketForm] = useState(false);
  const [ticketMessage, setTicketMessage] = useState("");
  const [submittedMessage, setSubmittedMessage] = useState("");
  const [tickets, setTickets] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("tiffinbox_support_tickets"));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState({
    subject: "",
    category: "Orders",
    orderId: "",
    message: "",
  });

  const filteredFaqs = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return faqs.filter((faq) => {
      const matchesCategory =
        selectedCategory === "All Topics" ||
        faq.category === selectedCategory;

      const matchesSearch =
        !query ||
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query) ||
        faq.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  const updateForm = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value }));
  };

  const submitTicket = (event) => {
    event.preventDefault();
    setTicketMessage("");

    if (!form.subject.trim() || !form.message.trim()) {
      setTicketMessage("Please enter a subject and describe your issue.");
      return;
    }

    const newTicket = {
      id: `TB-${Date.now().toString().slice(-6)}`,
      subject: form.subject.trim(),
      category: form.category,
      orderId: form.orderId.trim() || "Not provided",
      message: form.message.trim(),
      status: "Open",
      date: new Date().toLocaleDateString("en-IN"),
    };

    const updatedTickets = [newTicket, ...tickets];
    setTickets(updatedTickets);
    localStorage.setItem(
      "tiffinbox_support_tickets",
      JSON.stringify(updatedTickets)
    );

    setForm({
      subject: "",
      category: "Orders",
      orderId: "",
      message: "",
    });
    setShowTicketForm(false);
    setSubmittedMessage(
      `Your demo support ticket ${newTicket.id} has been created.`
    );
  };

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

          <Link
            to="/user/dashboard"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-green-700"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>
      </header> */}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-green-800 px-6 py-10 text-white sm:px-10 sm:py-14">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">
              <Headphones size={17} /> We're here to help
            </span>
            <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
              How can we
              <br />
              help you today?
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-green-100 sm:text-base">
              Find answers to common questions or contact our support team for
              help with your TiffinBox experience.
            </p>

            <div className="relative mt-7 max-w-xl">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search for answers..."
                className="w-full rounded-xl bg-white py-4 pl-12 pr-4 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:ring-4 focus:ring-green-300/30"
              />
            </div>
          </div>
          <div className="pointer-events-none absolute -right-10 -top-16 h-72 w-72 rounded-full bg-green-500/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 right-40 h-72 w-72 rounded-full bg-lime-300/20 blur-3xl" />
        </section>

        {/* Contact cards */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-700">
              <MessageCircle size={21} />
            </div>
            <h3 className="mt-4 font-bold text-gray-900">Create a Support Ticket</h3>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Describe your issue and create a support request.
            </p>
            <button
              onClick={() => {
                setShowTicketForm(true);
                setSubmittedMessage("");
              }}
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-green-700 hover:text-green-900"
            >
              Raise a ticket <ArrowRight size={16} />
            </button>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <Mail size={21} />
            </div>
            <h3 className="mt-4 font-bold text-gray-900">Email Support</h3>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Send your questions or concerns to our support team.
            </p>
            <a
              href="mailto:support@tiffinbox.example"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-green-700 hover:text-green-900"
            >
              support@tiffinbox.example <ArrowRight size={16} />
            </a>
            <p className="mt-2 text-xs text-gray-400">
              Demo email address — replace before launch.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-700">
              <Phone size={21} />
            </div>
            <h3 className="mt-4 font-bold text-gray-900">Phone Support</h3>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Phone support details can be added when your business contact
              number is finalized.
            </p>
            <p className="mt-4 text-sm font-bold text-gray-700">
              Contact number coming soon
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-12">
          <div className="mb-6">
            <p className="text-sm font-bold text-green-700">HELP CENTER</p>
            <h2 className="mt-2 text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Browse answers by topic or search for a specific question.
            </p>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  selectedCategory === category
                    ? "bg-green-700 text-white"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-green-300"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-4 space-y-3">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => {
                const isOpen = openFaq === faq.id;

                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    >
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wide text-green-700">
                          {faq.category}
                        </span>
                        <h3 className="mt-1 text-sm font-bold text-gray-900 sm:text-base">
                          {faq.question}
                        </h3>
                      </div>
                      <ChevronDown
                        size={20}
                        className={`shrink-0 text-gray-400 transition ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-gray-100 px-5 pb-5 pt-4">
                        <p className="text-sm leading-7 text-gray-600">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center">
                <HelpCircle
                  size={30}
                  className="mx-auto text-gray-400"
                />
                <h3 className="mt-3 font-bold text-gray-900">
                  No matching questions
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Try another search term or choose a different topic.
                </p>
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("All Topics");
                  }}
                  className="mt-4 text-sm font-bold text-green-700 hover:underline"
                >
                  Clear search and filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Support tickets */}
        <section className="mt-12 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Ticket size={20} className="text-green-700" />
                <h2 className="text-xl font-extrabold text-gray-900">
                  My Support Tickets
                </h2>
              </div>
              <p className="mt-2 text-sm text-gray-500">
                View the support requests created in this browser.
              </p>
            </div>
            <button
              onClick={() => {
                setShowTicketForm(true);
                setSubmittedMessage("");
              }}
              className="rounded-xl bg-green-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-green-800"
            >
              + New Ticket
            </button>
          </div>

          {submittedMessage && (
            <div className="mt-5 flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-800">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
              {submittedMessage}
            </div>
          )}

          {tickets.length > 0 ? (
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-100 text-xs uppercase tracking-wide text-gray-400">
                    <th className="px-3 py-3">Ticket ID</th>
                    <th className="px-3 py-3">Subject</th>
                    <th className="px-3 py-3">Category</th>
                    <th className="px-3 py-3">Date</th>
                    <th className="px-3 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {tickets.map((ticket) => (
                    <tr key={ticket.id} className="border-b border-gray-50">
                      <td className="px-3 py-4 font-bold text-green-700">
                        {ticket.id}
                      </td>
                      <td className="px-3 py-4 font-semibold text-gray-800">
                        {ticket.subject}
                      </td>
                      <td className="px-3 py-4 text-gray-500">
                        {ticket.category}
                      </td>
                      <td className="px-3 py-4 text-gray-500">
                        {ticket.date}
                      </td>
                      <td className="px-3 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            ticket.status === "Resolved"
                              ? "bg-green-50 text-green-700"
                              : "bg-yellow-50 text-yellow-700"
                          }`}
                        >
                          {ticket.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="mt-6 rounded-xl bg-gray-50 px-4 py-9 text-center">
              <MessageSquare
                size={28}
                className="mx-auto text-gray-400"
              />
              <p className="mt-3 text-sm font-semibold text-gray-700">
                You haven't created any support tickets yet.
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Your submitted requests will appear here.
              </p>
            </div>
          )}
        </section>

        {/* Quick links */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            to="/user/orders"
            className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:border-green-200 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-green-50 p-3 text-green-700">
                <ShoppingBag size={20} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">My Orders</h3>
                <p className="mt-1 text-xs text-gray-500">
                  Check order details and delivery status.
                </p>
              </div>
            </div>
            <ChevronRight size={19} className="text-gray-400" />
          </Link>

          <Link
            to="/user/settings"
            className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:border-green-200 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-green-50 p-3 text-green-700">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Account Settings</h3>
                <p className="mt-1 text-xs text-gray-500">
                  Manage your account preferences.
                </p>
              </div>
            </div>
            <ChevronRight size={19} className="text-gray-400" />
          </Link>
        </section>
      </main>

      {/* New ticket modal */}
      {showTicketForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-green-700">CONTACT SUPPORT</p>
                <h2 className="mt-1 text-2xl font-extrabold text-gray-900">
                  Create a Ticket
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Tell us what happened and we'll record your request.
                </p>
              </div>
              <button
                onClick={() => setShowTicketForm(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                aria-label="Close ticket form"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={submitTicket} className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Subject *
                </label>
                <input
                  required
                  value={form.subject}
                  onChange={(e) => updateForm("subject", e.target.value)}
                  placeholder="Briefly describe your issue"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => updateForm("category", e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-500"
                  >
                    {categories.slice(1).map((category) => (
                      <option key={category}>{category}</option>
                    ))}
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Order ID (optional)
                  </label>
                  <input
                    value={form.orderId}
                    onChange={(e) => updateForm("orderId", e.target.value)}
                    placeholder="e.g. TB-123456"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Describe your issue *
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => updateForm("message", e.target.value)}
                  placeholder="Please provide details so we can understand your issue..."
                  className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                />
              </div>

              {ticketMessage && (
                <p className="text-sm font-medium text-red-600">
                  {ticketMessage}
                </p>
              )}

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowTicketForm(false)}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-bold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800"
                >
                  <Send size={16} /> Submit Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-14 border-t border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-7 text-sm text-gray-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} TiffinBox. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link to="/user/dashboard" className="hover:text-green-700">
              Home
            </Link>
            <Link to="/user/orders" className="hover:text-green-700">
              My Orders
            </Link>
            <Link to="/user/settings" className="hover:text-green-700">
              Settings
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
