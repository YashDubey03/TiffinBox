
import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  IndianRupee,
  CalendarDays,
  Utensils,
  CheckCircle2,
  Search,
} from "lucide-react";

import axiosInstance from "../../api/axiosInstance";

const emptyForm = {
  name: "",
  type: "Daily",
  duration: 1,
  price: "",
  meals: 1,
  description: "",
};

const planTypes = [
  {
    title: "Daily",
    subtitle: "Flexible one-day meals",
    price: "Pay per meal",
  },
  {
    title: "Weekly",
    subtitle: "Convenient weekly subscriptions",
    price: "7-day plans",
  },
  {
    title: "Monthly",
    subtitle: "Long-term meal subscriptions",
    price: "30-day plans",
  },
];

export default function MealPlans() {
  const [plans, setPlans] = useState([]);
  const [shopId, setShopId] = useState("");

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // ==========================================
  // GET SHOP ID
  // ==========================================

  const getShopId = async () => {
    let currentShopId = localStorage.getItem("shopId");

    // If shop ID is not saved, fetch from backend
    if (!currentShopId) {
      const response = await axiosInstance.get("/shop/my-shops");

      const shops = response.data.shops || [];

      if (!shops.length) {
        throw new Error("No shop found. Please create your shop first.");
      }

      currentShopId = shops[0]._id;

      localStorage.setItem("shopId", currentShopId);
    }

    return currentShopId;
  };

  // ==========================================
  // NORMALIZE BACKEND DATA
  // ==========================================

  const normalizePlan = (plan) => ({
    id: plan._id || plan.id,
    name: plan.name,
    type: plan.type,
    duration: plan.duration,
    price: Number(plan.price),
    meals: plan.meals,
    description: plan.description || "",
    status:
      plan.status ||
      (plan.isActive ? "Active" : "Inactive"),
  });

  // ==========================================
  // GET ALL MEAL PLANS
  // ==========================================

  const fetchMealPlans = async (currentShopId) => {
    try {
      const response = await axiosInstance.get(
        `/shop/${currentShopId}/plans`
      );

      const fetchedPlans = response.data.mealPlans || [];

      setPlans(fetchedPlans.map(normalizePlan));
    } catch (error) {
      console.error("Fetch Meal Plans Error:", error);

      throw new Error(
        error.response?.data?.message ||
          "Failed to fetch meal plans."
      );
    }
  };

  // ==========================================
  // INITIAL LOAD
  // ==========================================

  useEffect(() => {
    const initializeMealPlans = async () => {
      try {
        setLoading(true);
        setError("");

        const currentShopId = await getShopId();

        setShopId(currentShopId);

        await fetchMealPlans(currentShopId);
      } catch (error) {
        console.error(error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    initializeMealPlans();
  }, []);

  // ==========================================
  // SEARCH AND STATISTICS
  // ==========================================

  const filteredPlans = plans.filter((plan) =>
    plan.name.toLowerCase().includes(search.toLowerCase())
  );

  const activePlans = plans.filter(
    (plan) => plan.status === "Active"
  ).length;

  const inactivePlans = plans.length - activePlans;

  // ==========================================
  // OPEN ADD MODAL
  // ==========================================

  const openAddModal = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setShowModal(true);
  };

  // ==========================================
  // OPEN EDIT MODAL
  // ==========================================

  const openEditModal = (plan) => {
    setEditingId(plan.id);

    setForm({
      name: plan.name,
      type: plan.type,
      duration: plan.duration,
      price: plan.price,
      meals: plan.meals,
      description: plan.description,
    });

    setShowModal(true);
  };

  // ==========================================
  // HANDLE PLAN TYPE CHANGE
  // ==========================================

  const handleTypeChange = (type) => {
    const durations = {
      Daily: 1,
      Weekly: 7,
      Monthly: 30,
      Custom: form.duration || 1,
    };

    setForm((previous) => ({
      ...previous,
      type,
      duration: durations[type],
    }));
  };

  // ==========================================
  // CREATE / UPDATE MEAL PLAN
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!shopId) {
      alert("Shop ID not found. Please login again.");
      return;
    }

    const payload = {
      name: form.name.trim(),
      type: form.type,
      duration: Number(form.duration),
      price: Number(form.price),
      meals: Number(form.meals),
      description: form.description.trim(),
    };

    if (
      !payload.name ||
      !Number.isInteger(payload.duration) ||
      payload.duration < 1 ||
      !Number.isFinite(payload.price) ||
      payload.price <= 0 ||
      !Number.isInteger(payload.meals) ||
      payload.meals < 1 ||
      payload.meals > 4
    ) {
      alert("Please enter valid plan details.");
      return;
    }

    try {
      setSubmitting(true);

      let response;

      if (editingId) {
        // UPDATE EXISTING PLAN

        response = await axiosInstance.put(
          `/shop/${shopId}/plans/${editingId}`,
          payload
        );

        console.log(
          "Updated Meal Plan:",
          response.data.mealPlan
        );

      } else {
        // CREATE NEW PLAN

        response = await axiosInstance.post(
          `/shop/${shopId}/plans`,
          payload
        );

        console.log(
          "Created Meal Plan:",
          response.data.mealPlan
        );
      }

      // Refresh list from MongoDB
      await fetchMealPlans(shopId);

      setShowModal(false);
      setForm({ ...emptyForm });
      setEditingId(null);

    } catch (error) {
      console.error("Save Meal Plan Error:", error);

      alert(
        error.response?.data?.message ||
          "Something went wrong while saving the meal plan."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ==========================================
  // TOGGLE PLAN STATUS
  // ==========================================

  const toggleStatus = async (id) => {
    try {
      const response = await axiosInstance.patch(
        `/shop/${shopId}/plans/${id}/status`
      );

      console.log(
        "Meal Plan Status Updated:",
        response.data.mealPlan
      );

      await fetchMealPlans(shopId);

    } catch (error) {
      console.error("Toggle Plan Status Error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to update meal plan status."
      );
    }
  };

  // ==========================================
  // DELETE MEAL PLAN
  // ==========================================

  const deletePlan = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this meal plan?"
    );

    if (!confirmed) return;

    try {
      await axiosInstance.delete(
        `/shop/${shopId}/plans/${id}`
      );

      setPlans((previous) =>
        previous.filter((plan) => plan.id !== id)
      );

      console.log("Meal Plan Deleted:", id);

    } catch (error) {
      console.error("Delete Meal Plan Error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to delete meal plan."
      );
    }
  };

  // ==========================================
  // CLOSE MODAL
  // ==========================================

  const closeModal = () => {
    if (submitting) return;

    setShowModal(false);
    setEditingId(null);
    setForm({ ...emptyForm });
  };

  // ==========================================
  // LOADING SCREEN
  // ==========================================

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-green-100 border-t-green-600" />
          <p className="mt-4 text-sm text-gray-500">
            Loading meal plans...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // ERROR SCREEN
  // ==========================================

  if (error) {
    return (
      <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-center">
        <p className="font-semibold text-red-700">
          {error}
        </p>

        <button
          onClick={() => window.location.reload()}
          className="mt-4 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* HEADER */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Pricing & Meal Plans
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Create affordable meal plans and subscription packages.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
        >
          <Plus size={18} />
          Create Meal Plan
        </button>
      </div>

      {/* STATISTICS */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <StatCard
          title="Total Plans"
          value={plans.length}
          icon={<Utensils size={22} />}
          color="blue"
        />

        <StatCard
          title="Active Plans"
          value={activePlans}
          icon={<CheckCircle2 size={22} />}
          color="green"
        />

        <StatCard
          title="Inactive Plans"
          value={inactivePlans}
          icon={<CalendarDays size={22} />}
          color="orange"
        />

      </div>

      {/* PLAN TYPES */}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

        {planTypes.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
              <CalendarDays size={21} />
            </div>

            <h3 className="font-bold text-gray-900">
              {item.title}
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              {item.subtitle}
            </p>

            <p className="mt-4 text-sm font-semibold text-green-700">
              {item.price}
            </p>
          </div>
        ))}

      </div>

      {/* ALL MEAL PLANS */}

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center">

          <div>
            <h2 className="font-semibold text-gray-900">
              All Meal Plans
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Manage your shop's pricing and subscriptions.
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search meal plans..."
              className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-green-500"
            />
          </div>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[750px] text-left">

            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-6 py-4">Plan Name</th>
                <th className="px-6 py-4">Duration</th>
                <th className="px-6 py-4">Meals / Day</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {filteredPlans.map((plan) => (

                <tr key={plan.id} className="hover:bg-gray-50">

                  <td className="px-6 py-4">
                    <p className="font-semibold text-gray-800">
                      {plan.name}
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      {plan.type} Plan
                    </p>
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {plan.duration}{" "}
                    {plan.duration === 1 ? "Day" : "Days"}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {plan.meals}
                  </td>

                  <td className="px-6 py-4">
                    <span className="inline-flex items-center font-semibold text-gray-800">
                      <IndianRupee size={14} />

                      {plan.price.toLocaleString("en-IN")}
                    </span>
                  </td>

                  <td className="px-6 py-4">

                    <button
                      onClick={() => toggleStatus(plan.id)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        plan.status === "Active"
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {plan.status}
                    </button>

                  </td>

                  <td className="px-6 py-4">

                    <div className="flex justify-end gap-2">

                      <button
                        onClick={() => openEditModal(plan)}
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                        title="Edit plan"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => deletePlan(plan.id)}
                        className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                        title="Delete plan"
                      >
                        <Trash2 size={17} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

              {filteredPlans.length === 0 && (

                <tr>
                  <td
                    colSpan="6"
                    className="px-6 py-12 text-center text-sm text-gray-500"
                  >
                    {search
                      ? "No meal plans found."
                      : "No meal plans created yet. Create your first meal plan."}
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* ADD / EDIT MODAL */}

      {showModal && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <form
            onSubmit={handleSubmit}
            className="max-h-[90vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
          >

            <div className="flex items-center justify-between">

              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {editingId
                    ? "Edit Meal Plan"
                    : "Create Meal Plan"}
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Enter the plan details.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={submitting}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>

            </div>

            {/* PLAN NAME */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Plan Name *
              </label>

              <input
                required
                maxLength={60}
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                placeholder="e.g. Monthly Lunch Plan"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
              />
            </div>

            {/* PLAN TYPE AND DURATION */}

            <div className="grid grid-cols-2 gap-4">

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Plan Type
                </label>

                <select
                  value={form.type}
                  onChange={(e) =>
                    handleTypeChange(e.target.value)
                  }
                  className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-500"
                >
                  <option>Daily</option>
                  <option>Weekly</option>
                  <option>Monthly</option>
                  <option>Custom</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Duration (Days)
                </label>

                <input
                  required
                  type="number"
                  min="1"
                  step="1"
                  value={form.duration}
                  disabled={form.type !== "Custom"}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      duration: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-500 disabled:bg-gray-100"
                />
              </div>

            </div>

            {/* PRICE AND MEALS */}

            <div className="grid grid-cols-2 gap-4">

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Price (₹) *
                </label>

                <input
                  required
                  type="number"
                  min="1"
                  step="0.01"
                  value={form.price}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      price: e.target.value,
                    })
                  }
                  placeholder="e.g. 1500"
                  className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Meals Per Day
                </label>

                <input
                  required
                  type="number"
                  min="1"
                  max="4"
                  step="1"
                  value={form.meals}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      meals: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-500"
                />
              </div>

            </div>

            {/* DESCRIPTION */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Description
              </label>

              <textarea
                rows="3"
                maxLength={250}
                value={form.description}
                onChange={(e) =>
                  setForm({
                    ...form,
                    description: e.target.value,
                  })
                }
                placeholder="Describe what customers get in this plan..."
                className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
              />
            </div>

            {/* ACTION BUTTONS */}

            <div className="flex justify-end gap-3 pt-2">

              <button
                type="button"
                onClick={closeModal}
                disabled={submitting}
                className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting
                  ? "Saving..."
                  : editingId
                    ? "Save Changes"
                    : "Create Plan"}
              </button>

            </div>

          </form>

        </div>

      )}

    </div>
  );
}


// ==========================================
// STATISTICS CARD
// ==========================================

function StatCard({ title, value, icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm text-gray-500">
            {title}
          </p>

          <h2 className="mt-2 text-2xl font-bold text-gray-900">
            {value}
          </h2>
        </div>

        <div className={`rounded-xl p-3 ${colors[color]}`}>
          {icon}
        </div>

      </div>

    </div>
  );
}
