
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  Eye,
  Clock,
  CheckCircle,
  AlertCircle,
  Ticket,
  X,
  Send,
  Download,
  RefreshCw,
  Headphones,
} from "lucide-react";

// --------------------------------------------------
// INITIAL SUPPORT TICKETS
// --------------------------------------------------

const initialTickets = [
  {
    // Demo details: the original uploaded file omitted
    // the beginning of this ticket object.
    id: "TKT-1001",
    name: "Customer",
    email: "customer@example.com",
    role: "Customer",
    subject: "Order delivery delayed",
    category: "Order Issue",
    priority: "High",
    status: "Open",
    agent: "Amit Verma",
    date: "2026-12-15",
    message:
      "My order was supposed to arrive an hour ago, but I have not received it yet.",
    replies: [
      {
        sender: "Support",
        message: "We are checking your order status.",
        date: "2026-12-15 10:30 AM",
      },
    ],
  },
  {
    id: "TKT-1002",
    name: "Priya Singh",
    email: "priya@gmail.com",
    role: "Customer",
    subject: "Payment deducted twice",
    category: "Payment",
    priority: "Urgent",
    status: "In Progress",
    agent: "Neha Gupta",
    date: "2026-12-15",
    message: "My account was charged twice for the same order.",
    replies: [],
  },
  {
    id: "TKT-1003",
    name: "Aman Patel",
    email: "aman@gmail.com",
    role: "Kitchen Owner",
    subject: "Unable to update menu",
    category: "Technical",
    priority: "Medium",
    status: "Open",
    agent: "Unassigned",
    date: "2026-12-14",
    message: "The daily menu update button is not working.",
    replies: [],
  },
  {
    id: "TKT-1004",
    name: "Sneha Verma",
    email: "sneha@gmail.com",
    role: "Customer",
    subject: "Refund not received",
    category: "Refund",
    priority: "High",
    status: "In Progress",
    agent: "Amit Verma",
    date: "2026-12-14",
    message: "My refund has not been credited to my bank account.",
    replies: [],
  },
  {
    id: "TKT-1005",
    name: "Karan Mehta",
    email: "karan@gmail.com",
    role: "Kitchen Owner",
    subject: "Account verification issue",
    category: "Account",
    priority: "Low",
    status: "Resolved",
    agent: "Neha Gupta",
    date: "2026-12-13",
    message: "Please help me complete my kitchen verification.",
    replies: [],
  },
  {
    id: "TKT-1006",
    name: "Anjali Rao",
    email: "anjali@gmail.com",
    role: "Customer",
    subject: "Incorrect food item received",
    category: "Order Issue",
    priority: "Medium",
    status: "Closed",
    agent: "Amit Verma",
    date: "2026-12-12",
    message: "I received a different food item than what I ordered.",
    replies: [],
  },
];

// --------------------------------------------------
// CONSTANTS
// --------------------------------------------------

const agents = [
  "Amit Verma",
  "Neha Gupta",
  "Rahul Das",
  "Unassigned",
];

const categories = [
  "Order Issue",
  "Payment",
  "Technical",
  "Refund",
  "Account",
];

const statusStyle = {
  Open: "bg-blue-50 text-blue-700",
  "In Progress": "bg-amber-50 text-amber-700",
  Resolved: "bg-green-50 text-green-700",
  Closed: "bg-slate-100 text-slate-600",
};

const priorityStyle = {
  Urgent: "bg-red-50 text-red-700",
  High: "bg-orange-50 text-orange-700",
  Medium: "bg-yellow-50 text-yellow-700",
  Low: "bg-green-50 text-green-700",
};

// --------------------------------------------------
// STAT CARD
// --------------------------------------------------

function StatCard({ title, value, icon: Icon, color, description }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-slate-500">{title}</p>

          <h3 className="text-2xl font-bold text-slate-800 mt-2">
            {value}
          </h3>

          <p className="text-xs text-slate-400 mt-2">
            {description}
          </p>
        </div>

        <div className={`p-3 rounded-xl ${color}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------
// MODAL
// --------------------------------------------------

function Modal({ title, onClose, children, wide = false }) {
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`bg-white rounded-2xl w-full ${
          wide ? "max-w-3xl" : "max-w-lg"
        } max-h-[90vh] overflow-y-auto`}
      >
        <div className="flex justify-between items-center p-5 border-b border-slate-100 sticky top-0 bg-white z-10">
          <h2 className="font-bold text-lg text-slate-800">
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 hover:bg-slate-100 rounded-lg"
          >
            <X size={19} />
          </button>
        </div>

        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

export default function SupportTickets() {
  const [tickets, setTickets] = useState(initialTickets);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [selectedTicket, setSelectedTicket] = useState(null);
  const [reply, setReply] = useState("");
  const [toast, setToast] = useState("");

  const toastTimer = useRef(null);

  // --------------------------------------------------
  // CLEAN UP TOAST TIMER
  // --------------------------------------------------

  useEffect(() => {
    return () => {
      if (toastTimer.current) {
        window.clearTimeout(toastTimer.current);
      }
    };
  }, []);

  // --------------------------------------------------
  // TOAST NOTIFICATION
  // --------------------------------------------------

  const notify = (message) => {
    setToast(message);

    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
    }

    toastTimer.current = window.setTimeout(() => {
      setToast("");
      toastTimer.current = null;
    }, 2500);
  };

  // --------------------------------------------------
  // STATISTICS
  // --------------------------------------------------

  const stats = useMemo(() => {
    return {
      total: tickets.length,

      open: tickets.filter(
        (ticket) => ticket.status === "Open"
      ).length,

      progress: tickets.filter(
        (ticket) => ticket.status === "In Progress"
      ).length,

      resolved: tickets.filter(
        (ticket) => ticket.status === "Resolved"
      ).length,

      urgent: tickets.filter(
        (ticket) =>
          ticket.priority === "Urgent" &&
          ticket.status !== "Closed" &&
          ticket.status !== "Resolved"
      ).length,
    };
  }, [tickets]);

  // --------------------------------------------------
  // FILTER TICKETS
  // --------------------------------------------------

  const filteredTickets = useMemo(() => {
    const term = search.trim().toLowerCase();

    return tickets.filter((ticket) => {
      const matchesSearch =
        ticket.id.toLowerCase().includes(term) ||
        ticket.name.toLowerCase().includes(term) ||
        ticket.subject.toLowerCase().includes(term) ||
        ticket.email.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All" ||
        ticket.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" ||
        ticket.priority === priorityFilter;

      const matchesCategory =
        categoryFilter === "All" ||
        ticket.category === categoryFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority &&
        matchesCategory
      );
    });
  }, [
    tickets,
    search,
    statusFilter,
    priorityFilter,
    categoryFilter,
  ]);

  // --------------------------------------------------
  // UPDATE TICKET
  // --------------------------------------------------

  const updateTicket = (id, updates) => {
    const existingTicket = tickets.find(
      (ticket) => ticket.id === id
    );

    if (!existingTicket) {
      console.warn("[TICKET_NOT_FOUND]", { ticketId: id });
      return;
    }

    const updatedTicket = {
      ...existingTicket,
      ...updates,
    };

    setTickets((previousTickets) =>
      previousTickets.map((ticket) =>
        ticket.id === id ? updatedTicket : ticket
      )
    );

    setSelectedTicket((previousTicket) =>
      previousTicket?.id === id
        ? updatedTicket
        : previousTicket
    );

    console.log("[TICKET_UPDATED]", {
      ticketId: id,
      changes: updates,
      updatedTicket,
    });

    notify("Ticket updated successfully");
  };

  // --------------------------------------------------
  // SEND REPLY
  // --------------------------------------------------

  const sendReply = () => {
    if (!selectedTicket || !reply.trim()) {
      return;
    }

    const newReply = {
      sender: "Admin",
      message: reply.trim(),
      date: new Date().toLocaleString(),
    };

    const ticketId = selectedTicket.id;

    const updatedReplies = [
      ...(selectedTicket.replies || []),
      newReply,
    ];

    updateTicket(ticketId, {
      replies: updatedReplies,
      status: "In Progress",
    });

    console.log("[SUPPORT_REPLY_ADDED]", {
      ticketId,
      reply: newReply,
    });

    setReply("");
    notify("Reply added successfully");
  };

  // --------------------------------------------------
  // EXPORT CSV
  // --------------------------------------------------

  const exportCSV = () => {
    if (filteredTickets.length === 0) {
      notify("No tickets available to export");
      return;
    }

    const headers = [
      "Ticket ID",
      "Customer",
      "Email",
      "Role",
      "Subject",
      "Category",
      "Priority",
      "Status",
      "Agent",
      "Date",
    ];

    const rows = filteredTickets.map((ticket) => [
      ticket.id,
      ticket.name,
      ticket.email,
      ticket.role,
      ticket.subject,
      ticket.category,
      ticket.priority,
      ticket.status,
      ticket.agent,
      ticket.date,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => {
            return `"${String(value ?? "").replace(/"/g, '""')}"`;
          })
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "tiffinbox-support-tickets.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);

    console.log("[TICKETS_EXPORTED]", {
      count: filteredTickets.length,
      tickets: filteredTickets,
      filename: "tiffinbox-support-tickets.csv",
    });

    notify("Tickets exported successfully");
  };

  // --------------------------------------------------
  // RESET FILTERS
  // --------------------------------------------------

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setPriorityFilter("All");
    setCategoryFilter("All");

    console.log("[TICKET_FILTERS_RESET]");

    notify("Filters reset successfully");
  };

  // --------------------------------------------------
  // OPEN TICKET
  // --------------------------------------------------

  const openTicket = (ticket) => {
    setSelectedTicket(ticket);
    setReply("");

    console.log("[TICKET_OPENED]", ticket);
  };

  // --------------------------------------------------
  // CLOSE TICKET MODAL
  // --------------------------------------------------

  const closeTicket = () => {
    console.log("[TICKET_MODAL_CLOSED]", {
      ticketId: selectedTicket?.id,
    });

    setSelectedTicket(null);
    setReply("");
  };

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* HEADER */}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Support Tickets
            </h1>

            <p className="text-sm text-slate-500 mt-1">
              Manage customer and kitchen owner support requests.
            </p>
          </div>

          <button
            type="button"
            onClick={exportCSV}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#153D2B] text-white rounded-xl hover:bg-green-900"
          >
            <Download size={17} />
            Export Tickets
          </button>
        </div>

        {/* STATISTICS */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
          <StatCard
            title="Total Tickets"
            value={stats.total}
            icon={Ticket}
            color="bg-slate-100 text-slate-700"
            description="All support requests"
          />

          <StatCard
            title="Open Tickets"
            value={stats.open}
            icon={AlertCircle}
            color="bg-blue-50 text-blue-600"
            description="Awaiting response"
          />

          <StatCard
            title="In Progress"
            value={stats.progress}
            icon={Clock}
            color="bg-amber-50 text-amber-600"
            description="Currently being handled"
          />

          <StatCard
            title="Resolved"
            value={stats.resolved}
            icon={CheckCircle}
            color="bg-green-50 text-green-600"
            description="Successfully resolved"
          />

          <StatCard
            title="Urgent Issues"
            value={stats.urgent}
            icon={Headphones}
            color="bg-red-50 text-red-600"
            description="Require attention"
          />
        </div>

        {/* FILTERS */}

        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="flex flex-col lg:flex-row gap-3">

            {/* SEARCH */}

            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-3 text-slate-400"
                size={18}
              />

              <input
                type="text"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);

                  console.log("[TICKET_SEARCH_CHANGED]", {
                    value: event.target.value,
                  });
                }}
                placeholder="Search ticket ID, customer, email or subject..."
                className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>

            {/* STATUS FILTER */}

            <select
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value);

                console.log("[STATUS_FILTER_CHANGED]", {
                  value: event.target.value,
                });
              }}
              className="border border-slate-200 rounded-xl px-3 py-2.5"
            >
              <option value="All">All Status</option>

              {Object.keys(statusStyle).map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            {/* PRIORITY FILTER */}

            <select
              value={priorityFilter}
              onChange={(event) => {
                setPriorityFilter(event.target.value);

                console.log("[PRIORITY_FILTER_CHANGED]", {
                  value: event.target.value,
                });
              }}
              className="border border-slate-200 rounded-xl px-3 py-2.5"
            >
              <option value="All">All Priority</option>

              {Object.keys(priorityStyle).map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>

            {/* CATEGORY FILTER */}

            <select
              value={categoryFilter}
              onChange={(event) => {
                setCategoryFilter(event.target.value);

                console.log("[CATEGORY_FILTER_CHANGED]", {
                  value: event.target.value,
                });
              }}
              className="border border-slate-200 rounded-xl px-3 py-2.5"
            >
              <option value="All">All Categories</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* TICKETS TABLE */}

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">

          <div className="p-5 border-b border-slate-100 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-800">
                All Support Tickets
              </h2>

              <p className="text-xs text-slate-500 mt-1">
                {filteredTickets.length} tickets found
              </p>
            </div>

            <button
              type="button"
              onClick={resetFilters}
              className="flex items-center gap-2 text-sm text-slate-500 hover:text-green-700"
            >
              <RefreshCw size={15} />
              Reset
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">

              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  {[
                    "Ticket",
                    "Customer",
                    "Subject",
                    "Priority",
                    "Assigned Agent",
                    "Date",
                    "Status",
                    "Action",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-5 py-4 font-semibold whitespace-nowrap"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {filteredTickets.map((ticket) => (
                  <tr
                    key={ticket.id}
                    className="hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 font-semibold text-green-800 whitespace-nowrap">
                      {ticket.id}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-slate-800">
                        {ticket.name}
                      </p>

                      <p className="text-xs text-slate-400">
                        {ticket.role}
                      </p>
                    </td>

                    <td className="px-5 py-4 min-w-48">
                      <p className="font-medium text-slate-700">
                        {ticket.subject}
                      </p>

                      <p className="text-xs text-slate-400">
                        {ticket.category}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          priorityStyle[ticket.priority] || ""
                        }`}
                      >
                        {ticket.priority}
                      </span>
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap text-slate-600">
                      {ticket.agent}
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap text-slate-500">
                      {ticket.date}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          statusStyle[ticket.status] || ""
                        }`}
                      >
                        {ticket.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => openTicket(ticket)}
                        title="View ticket"
                        aria-label={`View ${ticket.id}`}
                        className="p-2 rounded-lg text-green-700 hover:bg-green-50"
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredTickets.length === 0 && (
                  <tr>
                    <td
                      colSpan={8}
                      className="text-center py-12 text-slate-400"
                    >
                      No support tickets found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* TICKET DETAILS MODAL */}

        {selectedTicket && (
          <Modal
            title={`Ticket Details - ${selectedTicket.id}`}
            onClose={closeTicket}
            wide
          >
            <div className="space-y-5">

              {/* CUSTOMER AND SUBJECT */}

              <div className="grid sm:grid-cols-2 gap-4">

                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="text-xs text-slate-400">
                    Customer
                  </p>

                  <p className="font-semibold text-slate-800 mt-1">
                    {selectedTicket.name}
                  </p>

                  <p className="text-sm text-slate-500">
                    {selectedTicket.email}
                  </p>

                  <p className="text-xs text-green-700 mt-2">
                    {selectedTicket.role}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="text-xs text-slate-400">
                    Ticket Subject
                  </p>

                  <p className="font-semibold text-slate-800 mt-1">
                    {selectedTicket.subject}
                  </p>

                  <p className="text-sm text-slate-500 mt-1">
                    {selectedTicket.category}
                  </p>
                </div>
              </div>

              {/* UPDATE TICKET DETAILS */}

              <div className="grid sm:grid-cols-3 gap-3">

                <label className="text-sm text-slate-600">
                  Status

                  <select
                    value={selectedTicket.status}
                    onChange={(event) =>
                      updateTicket(selectedTicket.id, {
                        status: event.target.value,
                      })
                    }
                    className="w-full mt-2 border border-slate-200 rounded-xl p-2.5"
                  >
                    {Object.keys(statusStyle).map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="text-sm text-slate-600">
                  Priority

                  <select
                    value={selectedTicket.priority}
                    onChange={(event) =>
                      updateTicket(selectedTicket.id, {
                        priority: event.target.value,
                      })
                    }
                    className="w-full mt-2 border border-slate-200 rounded-xl p-2.5"
                  >
                    {Object.keys(priorityStyle).map((priority) => (
                      <option key={priority} value={priority}>
                        {priority}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="text-sm text-slate-600">
                  Assign Agent

                  <select
                    value={selectedTicket.agent}
                    onChange={(event) =>
                      updateTicket(selectedTicket.id, {
                        agent: event.target.value,
                      })
                    }
                    className="w-full mt-2 border border-slate-200 rounded-xl p-2.5"
                  >
                    {agents.map((agent) => (
                      <option key={agent} value={agent}>
                        {agent}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* CUSTOMER MESSAGE */}

              <div>
                <h3 className="font-semibold text-slate-800 mb-2">
                  Customer Message
                </h3>

                <div className="bg-slate-50 rounded-xl p-4 text-sm text-slate-700">
                  {selectedTicket.message}
                </div>
              </div>

              {/* CONVERSATION */}

              <div>
                <h3 className="font-semibold text-slate-800 mb-3">
                  Conversation ({selectedTicket.replies.length} replies)
                </h3>

                <div className="space-y-3 max-h-52 overflow-y-auto">

                  {selectedTicket.replies.map((item, index) => (
                    <div
                      key={`${selectedTicket.id}-${index}`}
                      className="bg-green-50 border border-green-100 rounded-xl p-3"
                    >
                      <div className="flex justify-between gap-2">
                        <p className="font-semibold text-sm text-green-800">
                          {item.sender}
                        </p>

                        <p className="text-xs text-slate-400">
                          {item.date}
                        </p>
                      </div>

                      <p className="text-sm text-slate-700 mt-2">
                        {item.message}
                      </p>
                    </div>
                  ))}

                  {selectedTicket.replies.length === 0 && (
                    <p className="text-sm text-slate-400">
                      No replies yet.
                    </p>
                  )}
                </div>
              </div>

              {/* WRITE REPLY */}

              {selectedTicket.status !== "Closed" &&
                selectedTicket.status !== "Resolved" && (
                  <div>
                    <label className="font-semibold text-sm text-slate-700">
                      Write a reply
                    </label>

                    <textarea
                      value={reply}
                      onChange={(event) => setReply(event.target.value)}
                      rows={3}
                      placeholder="Type your response..."
                      className="w-full mt-2 border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-green-600"
                    />

                    <button
                      type="button"
                      onClick={sendReply}
                      disabled={!reply.trim()}
                      className="mt-3 flex items-center gap-2 bg-[#153D2B] text-white px-4 py-2.5 rounded-xl disabled:opacity-50"
                    >
                      <Send size={16} />
                      Send Reply
                    </button>
                  </div>
                )}

              {/* TICKET ACTIONS */}

              <div className="flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-4">

                {selectedTicket.status !== "Resolved" && (
                  <button
                    type="button"
                    onClick={() =>
                      updateTicket(selectedTicket.id, {
                        status: "Resolved",
                      })
                    }
                    className="px-4 py-2 rounded-xl bg-green-50 text-green-700 font-medium"
                  >
                    Mark Resolved
                  </button>
                )}

                {selectedTicket.status !== "Closed" && (
                  <button
                    type="button"
                    onClick={() =>
                      updateTicket(selectedTicket.id, {
                        status: "Closed",
                      })
                    }
                    className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-medium"
                  >
                    Close Ticket
                  </button>
                )}

                {selectedTicket.status === "Closed" && (
                  <button
                    type="button"
                    onClick={() =>
                      updateTicket(selectedTicket.id, {
                        status: "Open",
                      })
                    }
                    className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 font-medium"
                  >
                    Reopen Ticket
                  </button>
                )}
              </div>
            </div>
          </Modal>
        )}

        {/* TOAST */}

        {toast && (
          <div
            role="status"
            className="fixed bottom-5 right-5 z-[60] bg-[#153D2B] text-white px-5 py-3 rounded-xl shadow-lg text-sm"
          >
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}