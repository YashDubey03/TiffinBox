
import { useMemo, useState } from "react";
import {
  Receipt,
  IndianRupee,
  FileText,
  Download,
  Search,
  Eye,
  Filter,
  Settings,
  X,
  Printer,
  CalendarDays,
  CheckCircle2,
  Clock,
  TrendingUp,
  Save,
} from "lucide-react";

const initialInvoices = [
  {
    id: "INV001",
    orderId: "ORD001",
    customer: "Aarav Sharma",
    kitchen: "Homely Kitchen",
    date: "2026-12-10",
    subtotal: 1200,
    cgst: 30,
    sgst: 30,
    igst: 0,
    total: 1260,
    status: "Paid",
    gstin: "23ABCDE1234F1Z5",
  },
  {
    id: "INV002",
    orderId: "ORD002",
    customer: "Priya Singh",
    kitchen: "Healthy Tiffins",
    date: "2026-12-11",
    subtotal: 800,
    cgst: 20,
    sgst: 20,
    igst: 0,
    total: 840,
    status: "Paid",
    gstin: "23FGHIJ5678K1Z2",
  },
  {
    id: "INV003",
    orderId: "ORD003",
    customer: "Rahul Gupta",
    kitchen: "Daily Dabba",
    date: "2026-12-12",
    subtotal: 1500,
    cgst: 0,
    sgst: 0,
    igst: 75,
    total: 1575,
    status: "Pending",
    gstin: "27LMNOP1234Q1Z6",
  },
  {
    id: "INV004",
    orderId: "ORD004",
    customer: "Neha Jain",
    kitchen: "Maa Ki Rasoi",
    date: "2026-12-13",
    subtotal: 950,
    cgst: 23.75,
    sgst: 23.75,
    igst: 0,
    total: 997.5,
    status: "Paid",
    gstin: "23RSTUV5678W1Z3",
  },
  {
    id: "INV005",
    orderId: "ORD005",
    customer: "Karan Mehta",
    kitchen: "Fresh Meal Box",
    date: "2026-12-14",
    subtotal: 2000,
    cgst: 0,
    sgst: 0,
    igst: 100,
    total: 2100,
    status: "Pending",
    gstin: "27XYZAB1234C1Z9",
  },
  {
    id: "INV006",
    orderId: "ORD006",
    customer: "Pooja Verma",
    kitchen: "Spice Junction",
    date: "2026-12-15",
    subtotal: 1100,
    cgst: 27.5,
    sgst: 27.5,
    igst: 0,
    total: 1155,
    status: "Paid",
    gstin: "23DEFGH5678J1Z4",
  },
];

const defaultTaxSettings = {
  gstEnabled: true,
  cgst: 2.5,
  sgst: 2.5,
  igst: 5,
  invoicePrefix: "INV",
  businessName: "TiffinBox",
  businessGstin: "",
  invoiceNote: "Thank you for ordering with TiffinBox!",
};

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value);

const downloadCSV = (rows) => {
  const headers = [
    "Invoice ID",
    "Order ID",
    "Customer",
    "Kitchen",
    "Date",
    "Subtotal",
    "CGST",
    "SGST",
    "IGST",
    "Total",
    "Status",
    "GSTIN",
  ];

  const csvRows = rows.map((invoice) =>
    [
      invoice.id,
      invoice.orderId,
      invoice.customer,
      invoice.kitchen,
      invoice.date,
      invoice.subtotal,
      invoice.cgst,
      invoice.sgst,
      invoice.igst,
      invoice.total,
      invoice.status,
      invoice.gstin,
    ]
      .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
      .join(",")
  );

  const blob = new Blob([[headers.join(","), ...csvRows].join("\n")], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "tiffinbox-invoices.csv";
  link.click();
  URL.revokeObjectURL(url);
};

export default function TaxInvoices() {
  const [invoices, setInvoices] = useState(initialInvoices);
  const [settings, setSettings] = useState(() => {
    try {
      return {
        ...defaultTaxSettings,
        ...JSON.parse(localStorage.getItem("tiffinbox-tax-settings")),
      };
    } catch {
      return defaultTaxSettings;
    }
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [activeTab, setActiveTab] = useState("invoices");
  const [toast, setToast] = useState("");

  const filteredInvoices = useMemo(() => {
    return invoices.filter((invoice) => {
      const query = search.toLowerCase();

      const matchesSearch =
        invoice.id.toLowerCase().includes(query) ||
        invoice.orderId.toLowerCase().includes(query) ||
        invoice.customer.toLowerCase().includes(query) ||
        invoice.kitchen.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || invoice.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [invoices, search, statusFilter]);

  const stats = useMemo(() => {
    const totalTax = invoices.reduce(
      (sum, invoice) =>
        sum + invoice.cgst + invoice.sgst + invoice.igst,
      0
    );

    const paidTax = invoices
      .filter((invoice) => invoice.status === "Paid")
      .reduce(
        (sum, invoice) =>
          sum + invoice.cgst + invoice.sgst + invoice.igst,
        0
      );

    return {
      total: invoices.length,
      paid: invoices.filter((item) => item.status === "Paid").length,
      pending: invoices.filter((item) => item.status === "Pending").length,
      totalTax,
      paidTax,
    };
  }, [invoices]);

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2500);
  };

  const saveSettings = () => {
    localStorage.setItem("tiffinbox-tax-settings", JSON.stringify(settings));
    setShowSettings(false);
    showToast("Tax settings saved successfully.");
  };

  const updateInvoiceStatus = (id, status) => {
    setInvoices((previous) =>
      previous.map((invoice) =>
        invoice.id === id ? { ...invoice, status } : invoice
      )
    );
    setSelectedInvoice((previous) =>
      previous?.id === id ? { ...previous, status } : previous
    );
    showToast(`Invoice marked as ${status}.`);
  };

  const downloadInvoice = (invoice) => {
    const content = `
      <html>
        <head>
          <title>${invoice.id}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; color: #222; }
            .header { display: flex; justify-content: space-between; border-bottom: 2px solid #16a34a; padding-bottom: 20px; }
            h1 { color: #15803d; }
            table { width: 100%; border-collapse: collapse; margin-top: 30px; }
            td, th { border: 1px solid #ddd; padding: 12px; text-align: left; }
            .total { font-weight: bold; font-size: 20px; }
            .note { margin-top: 35px; color: #666; }
          </style>
        </head>
        <body>
          <div class="header">
            <div><h1>${settings.businessName}</h1><p>Tax Invoice</p></div>
            <div><strong>${invoice.id}</strong><p>${invoice.date}</p></div>
          </div>
          <h3>Bill To: ${invoice.customer}</h3>
          <p>Order: ${invoice.orderId}</p>
          <p>Kitchen: ${invoice.kitchen}</p>
          <p>GSTIN: ${invoice.gstin}</p>
          <table>
            <tr><th>Description</th><th>Amount</th></tr>
            <tr><td>Food order subtotal</td><td>${money(invoice.subtotal)}</td></tr>
            <tr><td>CGST</td><td>${money(invoice.cgst)}</td></tr>
            <tr><td>SGST</td><td>${money(invoice.sgst)}</td></tr>
            <tr><td>IGST</td><td>${money(invoice.igst)}</td></tr>
            <tr class="total"><td>Total</td><td>${money(invoice.total)}</td></tr>
          </table>
          <p>Status: ${invoice.status}</p>
          <p class="note">${settings.invoiceNote}</p>
        </body>
      </html>
    `;

    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      showToast("Allow pop-ups to print this invoice.");
      return;
    }

    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  const exportInvoices = () => {
    downloadCSV(filteredInvoices);
    showToast("Invoice CSV exported.");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      {toast && (
        <div className="fixed right-5 top-5 z-[100] rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-xl">
          {toast}
        </div>
      )}

      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span>Admin</span><span>/</span><span>Finance</span><span>/</span>
              <span className="text-green-700">Tax & Invoices</span>
            </div>
            <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Tax & Invoices
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Monitor GST, manage tax preferences and review platform invoices.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setShowSettings(true)}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              <Settings size={17} /> Tax Settings
            </button>
            <button
              onClick={exportInvoices}
              className="flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
            >
              <Download size={17} /> Export CSV
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Total Invoices" value={stats.total} icon={FileText} />
          <StatCard title="Paid Invoices" value={stats.paid} icon={CheckCircle2} />
          <StatCard title="Pending Invoices" value={stats.pending} icon={Clock} />
          <StatCard title="GST Collected" value={money(stats.paidTax)} icon={IndianRupee} />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Total GST on invoices</p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">{money(stats.totalTax)}</h2>
              </div>
              <div className="rounded-xl bg-green-50 p-3 text-green-700">
                <TrendingUp size={23} />
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              <TaxBreakdown label="CGST" value={invoices.reduce((s, i) => s + i.cgst, 0)} />
              <TaxBreakdown label="SGST" value={invoices.reduce((s, i) => s + i.sgst, 0)} />
              <TaxBreakdown label="IGST" value={invoices.reduce((s, i) => s + i.igst, 0)} />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2">
              <Receipt className="text-green-700" size={20} />
              <h3 className="font-semibold text-slate-900">Current Tax Rates</h3>
            </div>
            <div className="mt-4 space-y-3">
              <RateRow label="CGST" value={`${settings.cgst}%`} />
              <RateRow label="SGST" value={`${settings.sgst}%`} />
              <RateRow label="IGST" value={`${settings.igst}%`} />
              <RateRow label="GST Status" value={settings.gstEnabled ? "Enabled" : "Disabled"} />
            </div>
            <button
              onClick={() => setShowSettings(true)}
              className="mt-4 w-full rounded-xl border border-green-200 bg-green-50 py-2.5 text-sm font-semibold text-green-700 hover:bg-green-100"
            >
              Configure Tax Rates
            </button>
          </div>
        </div>

        <div className="flex gap-2 border-b border-slate-200">
          <button
            onClick={() => setActiveTab("invoices")}
            className={`border-b-2 px-4 py-3 text-sm font-semibold ${activeTab === "invoices" ? "border-green-600 text-green-700" : "border-transparent text-slate-500"}`}
          >
            All Invoices
          </button>
          <button
            onClick={() => setActiveTab("tax")}
            className={`border-b-2 px-4 py-3 text-sm font-semibold ${activeTab === "tax" ? "border-green-600 text-green-700" : "border-transparent text-slate-500"}`}
          >
            Tax Summary
          </button>
        </div>

        {activeTab === "invoices" ? (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="flex flex-col gap-3 border-b border-slate-100 p-5 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="font-bold text-slate-900">Invoice Records</h2>
                <p className="mt-1 text-xs text-slate-500">{filteredInvoices.length} invoices found</p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search invoice, customer..."
                    className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-green-500 sm:w-64"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-green-500"
                >
                  <option>All</option>
                  <option>Paid</option>
                  <option>Pending</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[950px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    {["Invoice", "Customer", "Kitchen", "Date", "Tax Amount", "Total", "Status", "Actions"].map((heading) => (
                      <th key={heading} className="px-5 py-4 font-semibold">{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredInvoices.map((invoice) => (
                    <tr key={invoice.id} className="hover:bg-slate-50">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-900">{invoice.id}</p>
                        <p className="text-xs text-slate-400">{invoice.orderId}</p>
                      </td>
                      <td className="px-5 py-4 font-medium text-slate-700">{invoice.customer}</td>
                      <td className="px-5 py-4 text-slate-600">{invoice.kitchen}</td>
                      <td className="px-5 py-4 text-slate-600">{invoice.date}</td>
                      <td className="px-5 py-4 font-medium text-slate-700">
                        {money(invoice.cgst + invoice.sgst + invoice.igst)}
                      </td>
                      <td className="px-5 py-4 font-bold text-slate-900">{money(invoice.total)}</td>
                      <td className="px-5 py-4">
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${invoice.status === "Paid" ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-700"}`}>
                          {invoice.status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedInvoice(invoice)}
                            title="View invoice"
                            className="rounded-lg p-2 text-slate-500 hover:bg-green-50 hover:text-green-700"
                          >
                            <Eye size={17} />
                          </button>
                          <button
                            onClick={() => downloadInvoice(invoice)}
                            title="Print invoice"
                            className="rounded-lg p-2 text-slate-500 hover:bg-green-50 hover:text-green-700"
                          >
                            <Download size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredInvoices.length === 0 && (
                    <tr>
                      <td colSpan="8" className="px-5 py-12 text-center text-slate-500">
                        No invoices found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="font-bold text-slate-900">Tax Breakdown</h2>
            <p className="mt-1 text-sm text-slate-500">Tax values calculated from the current demo invoice records.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <TaxBreakdown label="CGST" value={invoices.reduce((s, i) => s + i.cgst, 0)} />
              <TaxBreakdown label="SGST" value={invoices.reduce((s, i) => s + i.sgst, 0)} />
              <TaxBreakdown label="IGST" value={invoices.reduce((s, i) => s + i.igst, 0)} />
            </div>
            <div className="mt-6 rounded-xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Total GST across all invoices</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">{money(stats.totalTax)}</p>
            </div>
          </div>
        )}
      </div>

      {selectedInvoice && (
        <Modal title="Invoice Details" onClose={() => setSelectedInvoice(null)}>
          <div className="space-y-5">
            <div className="flex items-start justify-between rounded-xl bg-green-50 p-4">
              <div>
                <p className="text-xs text-green-700">Invoice Number</p>
                <h3 className="text-xl font-bold text-slate-900">{selectedInvoice.id}</h3>
                <p className="mt-1 text-xs text-slate-500">Order: {selectedInvoice.orderId}</p>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-green-700">{selectedInvoice.status}</span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <Info label="Customer" value={selectedInvoice.customer} />
              <Info label="Kitchen" value={selectedInvoice.kitchen} />
              <Info label="Invoice Date" value={selectedInvoice.date} />
              <Info label="GSTIN" value={selectedInvoice.gstin} />
            </div>
            <div className="rounded-xl border border-slate-200 p-4">
              <div className="space-y-3 text-sm">
                <Amount label="Subtotal" value={selectedInvoice.subtotal} />
                <Amount label="CGST" value={selectedInvoice.cgst} />
                <Amount label="SGST" value={selectedInvoice.sgst} />
                <Amount label="IGST" value={selectedInvoice.igst} />
                <div className="border-t border-slate-200 pt-3">
                  <Amount label="Total Amount" value={selectedInvoice.total} bold />
                </div>
              </div>
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              {selectedInvoice.status === "Pending" && (
                <button
                  onClick={() => updateInvoiceStatus(selectedInvoice.id, "Paid")}
                  className="rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
                >
                  Mark as Paid
                </button>
              )}
              <button
                onClick={() => downloadInvoice(selectedInvoice)}
                className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Printer size={16} /> Print Invoice
              </button>
            </div>
          </div>
        </Modal>
      )}

      {showSettings && (
        <Modal title="Tax Configuration" onClose={() => setShowSettings(false)}>
          <div className="space-y-4">
            <label className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
              <span className="text-sm font-semibold text-slate-700">Enable GST</span>
              <input
                type="checkbox"
                checked={settings.gstEnabled}
                onChange={(e) => setSettings({ ...settings, gstEnabled: e.target.checked })}
                className="h-4 w-4 accent-green-600"
              />
            </label>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <TaxInput label="CGST (%)" value={settings.cgst} onChange={(value) => setSettings({ ...settings, cgst: value })} />
              <TaxInput label="SGST (%)" value={settings.sgst} onChange={(value) => setSettings({ ...settings, sgst: value })} />
              <TaxInput label="IGST (%)" value={settings.igst} onChange={(value) => setSettings({ ...settings, igst: value })} />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Invoice Prefix</label>
              <input value={settings.invoicePrefix} onChange={(e) => setSettings({ ...settings, invoicePrefix: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-green-500" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Business Name</label>
              <input value={settings.businessName} onChange={(e) => setSettings({ ...settings, businessName: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-green-500" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Business GSTIN</label>
              <input value={settings.businessGstin} onChange={(e) => setSettings({ ...settings, businessGstin: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-green-500" placeholder="Enter GSTIN" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Invoice Note</label>
              <textarea value={settings.invoiceNote} onChange={(e) => setSettings({ ...settings, invoiceNote: e.target.value })} rows="2" className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-green-500" />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setShowSettings(false)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600">Cancel</button>
              <button onClick={saveSettings} className="flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700">
                <Save size={16} /> Save Settings
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className="rounded-xl bg-green-50 p-3 text-green-700"><Icon size={20} /></div>
      </div>
      <p className="mt-4 text-2xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

function TaxBreakdown({ label, value }) {
  return (
    <div className="rounded-xl bg-slate-50 p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-lg font-bold text-slate-900">{money(value)}</p>
    </div>
  );
}

function RateRow({ label, value }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-100 pb-3 text-sm last:border-0 last:pb-0">
      <span className="text-slate-500">{label}</span>
      <span className="font-semibold text-slate-900">{value}</span>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div>
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 font-semibold text-slate-800">{value}</p>
    </div>
  );
}

function Amount({ label, value, bold }) {
  return (
    <div className={`flex justify-between ${bold ? "text-base font-bold text-slate-900" : "text-slate-600"}`}>
      <span>{label}</span>
      <span>{money(value)}</span>
    </div>
  );
}

function TaxInput({ label, value, onChange }) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">{label}</label>
      <input
        type="number"
        min="0"
        max="100"
        step="0.01"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-green-500"
      />
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
          <button onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
            <X size={19} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}