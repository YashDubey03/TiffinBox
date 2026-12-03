
// import { useMemo, useState } from "react";
// import {
//   Plus,
//   Search,
//   Trash2,
//   CalendarDays,
//   Utensils,
//   IndianRupee,
//   X,
//   Check,
//   Leaf,
//   Save,
// } from "lucide-react";

// const days = [
//   "Monday",
//   "Tuesday",
//   "Wednesday",
//   "Thursday",
//   "Friday",
//   "Saturday",
//   "Sunday",
// ];

// const sampleFoodItems = [
//   {
//     id: 1,
//     name: "Paneer Butter Masala",
//     category: "North Indian",
//     price: 180,
//     type: "Veg",
//   },
//   {
//     id: 2,
//     name: "Dal Tadka",
//     category: "North Indian",
//     price: 120,
//     type: "Veg",
//   },
//   {
//     id: 3,
//     name: "Masala Dosa",
//     category: "South Indian",
//     price: 90,
//     type: "Veg",
//   },
//   {
//     id: 4,
//     name: "Chicken Thali",
//     category: "Non-Veg Meals",
//     price: 220,
//     type: "Non-Veg",
//   },
//   {
//     id: 5,
//     name: "Veg Thali",
//     category: "Healthy Meals",
//     price: 150,
//     type: "Veg",
//   },
//   {
//     id: 6,
//     name: "Rajma Chawal",
//     category: "North Indian",
//     price: 130,
//     type: "Veg",
//   },
//   {
//     id: 7,
//     name: "Aloo Paratha",
//     category: "Breakfast",
//     price: 80,
//     type: "Veg",
//   },
// ];

// const initialWeeklyMenu = {
//   Monday: [1, 2, 7],
//   Tuesday: [3, 5],
//   Wednesday: [1, 6],
//   Thursday: [2, 4],
//   Friday: [1, 5, 7],
//   Saturday: [3, 4, 6],
//   Sunday: [5, 6, 7],
// };

// export default function DailyMenu() {
//   const [selectedDay, setSelectedDay] = useState("Monday");
//   const [weeklyMenu, setWeeklyMenu] = useState(initialWeeklyMenu);
//   const [foodItems] = useState(sampleFoodItems);
//   const [showModal, setShowModal] = useState(false);
//   const [search, setSearch] = useState("");
//   const [availability, setAvailability] = useState(
//     Object.fromEntries(days.map((day) => [day, true]))
//   );
//   const [specialPrices, setSpecialPrices] = useState({});

//   const selectedItems = useMemo(() => {
//     return foodItems.filter((item) =>
//       (weeklyMenu[selectedDay] || []).includes(item.id)
//     );
//   }, [foodItems, weeklyMenu, selectedDay]);

//   const availableItems = useMemo(() => {
//     return foodItems.filter(
//       (item) =>
//         !(weeklyMenu[selectedDay] || []).includes(item.id) &&
//         item.name.toLowerCase().includes(search.toLowerCase())
//     );
//   }, [foodItems, weeklyMenu, selectedDay, search]);

//   const addItem = (id) => {
//     setWeeklyMenu((previous) => ({
//       ...previous,
//       [selectedDay]: [...(previous[selectedDay] || []), id],
//     }));
//   };

//   const removeItem = (id) => {
//     setWeeklyMenu((previous) => ({
//       ...previous,
//       [selectedDay]: previous[selectedDay].filter(
//         (itemId) => itemId !== id
//       ),
//     }));
//   };

//   const toggleAvailability = () => {
//     setAvailability((previous) => ({
//       ...previous,
//       [selectedDay]: !previous[selectedDay],
//     }));
//   };

//   const updatePrice = (id, value) => {
//     setSpecialPrices((previous) => ({
//       ...previous,
//       [`${selectedDay}-${id}`]: value,
//     }));
//   };

//   const getPrice = (item) => {
//     const specialPrice = specialPrices[`${selectedDay}-${item.id}`];
//     return specialPrice !== undefined && specialPrice !== ""
//       ? Number(specialPrice)
//       : item.price;
//   };

//   const totalItems = Object.values(weeklyMenu).reduce(
//     (total, items) => total + items.length,
//     0
//   );

//   const openAddModal = () => {
//     setSearch("");
//     setShowModal(true);
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">Daily Menu</h1>
//           <p className="mt-1 text-sm text-gray-500">
//             Plan your food availability for every day of the week.
//           </p>
//         </div>

//         <div className="flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
//           <CalendarDays size={18} />
//           Weekly Menu
//         </div>
//       </div>

//       {/* Overview */}
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//         <StatCard
//           title="Total Menu Items"
//           value={totalItems}
//           icon={<Utensils size={22} />}
//           color="blue"
//         />
//         <StatCard
//           title="Days Scheduled"
//           value={days.filter((day) => weeklyMenu[day]?.length > 0).length}
//           icon={<CalendarDays size={22} />}
//           color="green"
//         />
//         <StatCard
//           title="Menu Items Today"
//           value={selectedItems.length}
//           icon={<Leaf size={22} />}
//           color="orange"
//         />
//       </div>

//       {/* Day Selector */}
//       <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
//         <div className="mb-4">
//           <h2 className="font-semibold text-gray-900">Select a Day</h2>
//           <p className="mt-1 text-xs text-gray-500">
//             Choose a day to manage its food menu.
//           </p>
//         </div>

//         <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
//           {days.map((day) => {
//             const isSelected = selectedDay === day;
//             const count = weeklyMenu[day]?.length || 0;

//             return (
//               <button
//                 key={day}
//                 onClick={() => setSelectedDay(day)}
//                 className={`rounded-xl border p-3 text-left transition ${
//                   isSelected
//                     ? "border-green-600 bg-green-50"
//                     : "border-gray-100 bg-white hover:border-green-300"
//                 }`}
//               >
//                 <p
//                   className={`text-sm font-semibold ${
//                     isSelected ? "text-green-700" : "text-gray-700"
//                   }`}
//                 >
//                   {day.slice(0, 3)}
//                 </p>
//                 <p className="mt-1 text-xs text-gray-500">
//                   {count} {count === 1 ? "item" : "items"}
//                 </p>
//                 <div
//                   className={`mt-3 h-1.5 rounded-full ${
//                     count > 0 ? "bg-green-500" : "bg-gray-200"
//                   }`}
//                 />
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* Selected Day Menu */}
//       <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
//         <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
//           <div>
//             <h2 className="text-lg font-bold text-gray-900">
//               {selectedDay}'s Menu
//             </h2>
//             <p className="mt-1 text-xs text-gray-500">
//               {selectedItems.length} food items added to this day's menu.
//             </p>
//           </div>

//           <div className="flex flex-wrap items-center gap-3">
//             <button
//               onClick={toggleAvailability}
//               className={`rounded-xl px-4 py-2.5 text-sm font-semibold ${
//                 availability[selectedDay]
//                   ? "bg-green-50 text-green-700"
//                   : "bg-red-50 text-red-600"
//               }`}
//             >
//               {availability[selectedDay] ? "Menu Active" : "Menu Inactive"}
//             </button>

//             <button
//               onClick={openAddModal}
//               className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
//             >
//               <Plus size={17} />
//               Add Items
//             </button>
//           </div>
//         </div>

//         {selectedItems.length > 0 ? (
//           <div className="divide-y divide-gray-100">
//             {selectedItems.map((item) => (
//               <div
//                 key={item.id}
//                 className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
//               >
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
//                     <Utensils size={21} />
//                   </div>

//                   <div>
//                     <h3 className="font-semibold text-gray-800">
//                       {item.name}
//                     </h3>
//                     <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-gray-500">
//                       <span>{item.category}</span>
//                       <span>•</span>
//                       <span
//                         className={
//                           item.type === "Veg"
//                             ? "font-medium text-green-600"
//                             : "font-medium text-red-600"
//                         }
//                       >
//                         {item.type}
//                       </span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="flex flex-wrap items-center gap-3">
//                   <label className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2">
//                     <IndianRupee size={14} className="text-gray-500" />
//                     <input
//                       type="number"
//                       min="1"
//                       value={specialPrices[`${selectedDay}-${item.id}`] ?? item.price}
//                       onChange={(e) => updatePrice(item.id, e.target.value)}
//                       className="w-20 text-sm font-semibold text-gray-800 outline-none"
//                       aria-label={`Price for ${item.name}`}
//                     />
//                   </label>

//                   <button
//                     onClick={() => removeItem(item.id)}
//                     title="Remove from this day's menu"
//                     className="rounded-lg p-2.5 text-red-600 transition hover:bg-red-50"
//                   >
//                     <Trash2 size={18} />
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="px-5 py-14 text-center">
//             <Utensils
//               size={36}
//               className="mx-auto mb-3 text-gray-300"
//             />
//             <h3 className="font-semibold text-gray-700">
//               No items in this menu
//             </h3>
//             <p className="mt-1 text-sm text-gray-400">
//               Add food items to make this day's menu.
//             </p>
//             <button
//               onClick={openAddModal}
//               className="mt-4 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
//             >
//               Add Food Items
//             </button>
//           </div>
//         )}

//         <div className="flex flex-col justify-between gap-3 border-t border-gray-100 bg-gray-50 px-5 py-4 sm:flex-row sm:items-center">
//           <p className="text-sm text-gray-500">
//             Changes are currently stored in this page's state.
//           </p>
//           <button
//             type="button"
//             onClick={() => alert("Menu is ready. Backend saving will be added next.")}
//             className="inline-flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
//           >
//             <Save size={17} />
//             Save Menu
//           </button>
//         </div>
//       </div>

//       {/* Add Items Modal */}
//       {showModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
//           <div className="flex max-h-[85vh] w-full max-w-lg flex-col rounded-2xl bg-white shadow-xl">
//             <div className="flex items-center justify-between border-b border-gray-100 p-5">
//               <div>
//                 <h2 className="text-lg font-bold text-gray-900">
//                   Add Food Items
//                 </h2>
//                 <p className="mt-1 text-xs text-gray-500">
//                   Select items for {selectedDay}.
//                 </p>
//               </div>
//               <button
//                 onClick={() => setShowModal(false)}
//                 className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <div className="border-b border-gray-100 p-4">
//               <div className="relative">
//                 <Search
//                   size={17}
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                 />
//                 <input
//                   type="text"
//                   placeholder="Search available food items..."
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-green-500"
//                 />
//               </div>
//             </div>

//             <div className="flex-1 space-y-2 overflow-y-auto p-4">
//               {availableItems.length > 0 ? (
//                 availableItems.map((item) => (
//                   <div
//                     key={item.id}
//                     className="flex items-center justify-between rounded-xl border border-gray-100 p-3"
//                   >
//                     <div>
//                       <h3 className="text-sm font-semibold text-gray-800">
//                         {item.name}
//                       </h3>
//                       <p className="mt-1 text-xs text-gray-500">
//                         {item.category} · ₹{item.price} · {item.type}
//                       </p>
//                     </div>
//                     <button
//                       onClick={() => addItem(item.id)}
//                       className="inline-flex items-center gap-1 rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-700 hover:bg-green-100"
//                     >
//                       <Plus size={15} />
//                       Add
//                     </button>
//                   </div>
//                 ))
//               ) : (
//                 <p className="py-10 text-center text-sm text-gray-500">
//                   No more food items available to add.
//                 </p>
//               )}
//             </div>

//             <div className="flex justify-end border-t border-gray-100 p-4">
//               <button
//                 onClick={() => setShowModal(false)}
//                 className="rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
//               >
//                 Done
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// function StatCard({ title, value, icon, color }) {
//   const colors = {
//     blue: "bg-blue-50 text-blue-600",
//     green: "bg-green-50 text-green-600",
//     orange: "bg-orange-50 text-orange-600",
//   };

//   return (
//     <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
//       <div className="flex items-center justify-between">
//         <div>
//           <p className="text-sm text-gray-500">{title}</p>
//           <h2 className="mt-2 text-2xl font-bold text-gray-900">{value}</h2>
//         </div>
//         <div className={`rounded-xl p-3 ${colors[color]}`}>{icon}</div>
//       </div>
//     </div>
//   );
// }






import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Trash2,
  CalendarDays,
  Utensils,
  IndianRupee,
  X,
  Leaf,
  Save,
  Pencil,
  Copy,
  Check,
  Clock,
  AlertTriangle,
  RotateCcw,
} from "lucide-react";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const sampleFoodItems = [
  { id: 1, name: "Paneer Butter Masala", category: "North Indian", price: 180, type: "Veg" },
  { id: 2, name: "Dal Tadka", category: "North Indian", price: 120, type: "Veg" },
  { id: 3, name: "Masala Dosa", category: "South Indian", price: 90, type: "Veg" },
  { id: 4, name: "Chicken Thali", category: "Non-Veg Meals", price: 220, type: "Non-Veg" },
  { id: 5, name: "Veg Thali", category: "Healthy Meals", price: 150, type: "Veg" },
  { id: 6, name: "Rajma Chawal", category: "North Indian", price: 130, type: "Veg" },
  { id: 7, name: "Aloo Paratha", category: "Breakfast", price: 80, type: "Veg" },
];

const initialWeeklyMenu = {
  Monday: [1, 2, 7],
  Tuesday: [3, 5],
  Wednesday: [1, 6],
  Thursday: [2, 4],
  Friday: [1, 5, 7],
  Saturday: [3, 4, 6],
  Sunday: [5, 6, 7],
};

const defaultAvailability = Object.fromEntries(
  days.map((day) => [day, true])
);

export default function DailyMenu() {
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [weeklyMenu, setWeeklyMenu] = useState(initialWeeklyMenu);
  const [foodItems] = useState(sampleFoodItems);

  const [availability, setAvailability] = useState(defaultAvailability);
  const [specialPrices, setSpecialPrices] = useState({});

  const [showModal, setShowModal] = useState(false);
  const [showCopyModal, setShowCopyModal] = useState(false);
  const [search, setSearch] = useState("");

  const [editMode, setEditMode] = useState(false);
  const [copyDays, setCopyDays] = useState([]);
  const [copyMode, setCopyMode] = useState("replace");
  const [savedMessage, setSavedMessage] = useState("");

  // Load previously saved menu.
  useEffect(() => {
    try {
      const saved = localStorage.getItem("tiffinbox_weekly_menu");

      if (saved) {
        const data = JSON.parse(saved);

        setWeeklyMenu(data.weeklyMenu || initialWeeklyMenu);
        setAvailability(data.availability || defaultAvailability);
        setSpecialPrices(data.specialPrices || {});
      }
    } catch (error) {
      console.error("Unable to load saved menu:", error);
    }
  }, []);

  const selectedItems = useMemo(() => {
    return foodItems.filter((item) =>
      (weeklyMenu[selectedDay] || []).includes(item.id)
    );
  }, [foodItems, weeklyMenu, selectedDay]);

  const availableItems = useMemo(() => {
    return foodItems.filter(
      (item) =>
        !(weeklyMenu[selectedDay] || []).includes(item.id) &&
        item.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [foodItems, weeklyMenu, selectedDay, search]);

  const totalItems = Object.values(weeklyMenu).reduce(
    (total, items) => total + items.length,
    0
  );

  const scheduledDays = days.filter(
    (day) => weeklyMenu[day]?.length > 0
  ).length;

  const updateWeeklyMenu = (updatedMenu) => {
    setWeeklyMenu(updatedMenu);
    setSavedMessage("");
  };

  // Add a food item to the selected day.
  const addItem = (id) => {
    updateWeeklyMenu({
      ...weeklyMenu,
      [selectedDay]: [...(weeklyMenu[selectedDay] || []), id],
    });
  };

  // Remove one food item from the selected day.
  const removeItem = (id) => {
    updateWeeklyMenu({
      ...weeklyMenu,
      [selectedDay]: (weeklyMenu[selectedDay] || []).filter(
        (itemId) => itemId !== id
      ),
    });

    setSpecialPrices((previous) => {
      const updated = { ...previous };
      delete updated[`${selectedDay}-${id}`];
      return updated;
    });
  };

  // Change the special price for a particular day.
  const updatePrice = (id, value) => {
    setSpecialPrices((previous) => ({
      ...previous,
      [`${selectedDay}-${id}`]: value,
    }));

    setSavedMessage("");
  };

  const getPrice = (item, day = selectedDay) => {
    const specialPrice = specialPrices[`${day}-${item.id}`];

    return specialPrice !== undefined && specialPrice !== ""
      ? Number(specialPrice)
      : item.price;
  };

  // Activate/deactivate the selected day's menu.
  const toggleAvailability = () => {
    setAvailability((previous) => ({
      ...previous,
      [selectedDay]: !previous[selectedDay],
    }));

    setSavedMessage("");
  };

  // Delete the entire selected day's menu.
  const deleteDailyMenu = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the complete ${selectedDay} menu?`
    );

    if (!confirmed) return;

    updateWeeklyMenu({
      ...weeklyMenu,
      [selectedDay]: [],
    });

    setSpecialPrices((previous) => {
      const updated = { ...previous };

      foodItems.forEach((item) => {
        delete updated[`${selectedDay}-${item.id}`];
      });

      return updated;
    });

    setEditMode(false);
  };

  // Select days for copying the current menu.
  const toggleCopyDay = (day) => {
    setCopyDays((previous) =>
      previous.includes(day)
        ? previous.filter((item) => item !== day)
        : [...previous, day]
    );
  };

  // Copy current menu to other selected days.
  const copyMenuToDays = () => {
    if (copyDays.length === 0) return;

    const sourceItems = weeklyMenu[selectedDay] || [];
    const updatedMenu = { ...weeklyMenu };
    const updatedPrices = { ...specialPrices };

    copyDays.forEach((targetDay) => {
      const existingItems = updatedMenu[targetDay] || [];

      if (copyMode === "replace") {
        updatedMenu[targetDay] = [...sourceItems];
      } else {
        updatedMenu[targetDay] = [
          ...new Set([...existingItems, ...sourceItems]),
        ];
      }

      // Copy day-specific prices for the items being copied.
      sourceItems.forEach((id) => {
        const sourcePrice = specialPrices[`${selectedDay}-${id}`];
        const targetKey = `${targetDay}-${id}`;

        if (sourcePrice !== undefined && sourcePrice !== "") {
          updatedPrices[targetKey] = sourcePrice;
        } else if (copyMode === "replace") {
          delete updatedPrices[targetKey];
        }
      });
    });

    setWeeklyMenu(updatedMenu);
    setSpecialPrices(updatedPrices);
    setShowCopyModal(false);
    setCopyDays([]);
    setSavedMessage("");

    alert(`Menu copied to ${copyDays.length} selected day(s).`);
  };

  // Save all weekly menu changes.
  const saveMenu = () => {
    const data = {
      weeklyMenu,
      availability,
      specialPrices,
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "tiffinbox_weekly_menu",
      JSON.stringify(data)
    );

    setSavedMessage("Your weekly menu has been saved successfully.");
    setEditMode(false);
  };

  const openAddModal = () => {
    setSearch("");
    setShowModal(true);
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Daily Menu
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Create, edit and schedule your food menu for the week.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
          <CalendarDays size={18} />
          Weekly Menu
        </div>
      </div>

      {/* Save message */}
      {savedMessage && (
        <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          <Check size={18} />
          {savedMessage}
        </div>
      )}

      {/* Overview */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Total Menu Items"
          value={totalItems}
          icon={<Utensils size={22} />}
          color="blue"
        />

        <StatCard
          title="Days Scheduled"
          value={scheduledDays}
          icon={<CalendarDays size={22} />}
          color="green"
        />

        <StatCard
          title="Menu Items Today"
          value={selectedItems.length}
          icon={<Leaf size={22} />}
          color="orange"
        />
      </div>

      {/* Day Selector */}
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="mb-4">
          <h2 className="font-semibold text-gray-900">
            Select a Day
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Choose a day to manage its food menu.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {days.map((day) => {
            const isSelected = selectedDay === day;
            const count = weeklyMenu[day]?.length || 0;

            return (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`rounded-xl border p-3 text-left transition ${
                  isSelected
                    ? "border-green-600 bg-green-50"
                    : "border-gray-100 bg-white hover:border-green-300"
                }`}
              >
                <p
                  className={`text-sm font-semibold ${
                    isSelected ? "text-green-700" : "text-gray-700"
                  }`}
                >
                  {day.slice(0, 3)}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {count} {count === 1 ? "item" : "items"}
                </p>

                <div
                  className={`mt-3 h-1.5 rounded-full ${
                    count > 0 ? "bg-green-500" : "bg-gray-200"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Day Menu */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              {selectedDay}'s Menu
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              {selectedItems.length} food items in this day's menu.
            </p>

            <span
              className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                availability[selectedDay]
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {availability[selectedDay] ? "Accepting Orders" : "Not Accepting Orders"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={toggleAvailability}
              className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                availability[selectedDay]
                  ? "bg-green-50 text-green-700 hover:bg-green-100"
                  : "bg-red-50 text-red-600 hover:bg-red-100"
              }`}
            >
              {availability[selectedDay] ? "Deactivate" : "Activate"}
            </button>

            <button
              onClick={() => setEditMode(!editMode)}
              className={`inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold ${
                editMode
                  ? "bg-gray-900 text-white"
                  : "border border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Pencil size={16} />
              {editMode ? "Done Editing" : "Edit Menu"}
            </button>

            <button
              onClick={() => {
                setCopyDays([]);
                setShowCopyModal(true);
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-100"
            >
              <Copy size={16} />
              Copy to Days
            </button>

            <button
              onClick={openAddModal}
              className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-3 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
            >
              <Plus size={17} />
              Add Items
            </button>
          </div>
        </div>

        {/* Edit mode information */}
        {editMode && (
          <div className="flex items-center gap-2 bg-blue-50 px-5 py-3 text-sm text-blue-800">
            <Pencil size={16} />
            Edit mode is active. Change item prices or remove food items below.
          </div>
        )}

        {selectedItems.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {selectedItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
                    <Utensils size={21} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {item.name}
                    </h3>

                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-gray-500">
                      <span>{item.category}</span>
                      <span>•</span>
                      <span
                        className={
                          item.type === "Veg"
                            ? "font-medium text-green-600"
                            : "font-medium text-red-600"
                        }
                      >
                        {item.type}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <label className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2">
                    <IndianRupee size={14} className="text-gray-500" />
                    <input
                      type="number"
                      min="1"
                      disabled={!editMode}
                      value={
                        specialPrices[`${selectedDay}-${item.id}`] ?? item.price
                      }
                      onChange={(e) => updatePrice(item.id, e.target.value)}
                      className="w-20 text-sm font-semibold text-gray-800 outline-none disabled:bg-white"
                      aria-label={`Price for ${item.name}`}
                    />
                  </label>

                  {editMode && (
                    <button
                      onClick={() => removeItem(item.id)}
                      title="Remove this item"
                      className="rounded-lg p-2.5 text-red-600 transition hover:bg-red-50"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-5 py-14 text-center">
            <Utensils
              size={36}
              className="mx-auto mb-3 text-gray-300"
            />

            <h3 className="font-semibold text-gray-700">
              No items in this menu
            </h3>

            <p className="mt-1 text-sm text-gray-400">
              Add food items to make this day's menu.
            </p>

            <button
              onClick={openAddModal}
              className="mt-4 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
            >
              Add Food Items
            </button>
          </div>
        )}

        {/* Menu Actions */}
        <div className="flex flex-col justify-between gap-3 border-t border-gray-100 bg-gray-50 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-gray-700">
              Manage {selectedDay}'s Menu
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Save your changes or delete this day's complete menu.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={deleteDailyMenu}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
            >
              <Trash2 size={16} />
              Delete Menu
            </button>

            <button
              type="button"
              onClick={saveMenu}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
            >
              <Save size={17} />
              Save Menu
            </button>
          </div>
        </div>
      </div>

      {/* Add Items Modal */}
      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <div className="flex items-center justify-between border-b border-gray-100 p-5">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Add Food Items
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Select items for {selectedDay}.
              </p>
            </div>

            <button
              onClick={() => setShowModal(false)}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            >
              <X size={20} />
            </button>
          </div>

          <div className="border-b border-gray-100 p-4">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                placeholder="Search available food items..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-green-500"
              />
            </div>
          </div>

          <div className="max-h-[50vh] space-y-2 overflow-y-auto p-4">
            {availableItems.length > 0 ? (
              availableItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl border border-gray-100 p-3"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      {item.category} · ₹{item.price} · {item.type}
                    </p>
                  </div>

                  <button
                    onClick={() => addItem(item.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-700 hover:bg-green-100"
                  >
                    <Plus size={15} />
                    Add
                  </button>
                </div>
              ))
            ) : (
              <p className="py-10 text-center text-sm text-gray-500">
                No more food items available to add.
              </p>
            )}
          </div>

          <div className="flex justify-end border-t border-gray-100 p-4">
            <button
              onClick={() => setShowModal(false)}
              className="rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
            >
              Done
            </button>
          </div>
        </Modal>
      )}

      {/* Copy Menu Modal */}
      {showCopyModal && (
        <Modal onClose={() => setShowCopyModal(false)}>
          <div className="flex items-center justify-between border-b border-gray-100 p-5">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Copy Menu to Upcoming Days
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Copy {selectedDay}'s menu to other days in your weekly schedule.
              </p>
            </div>

            <button
              onClick={() => setShowCopyModal(false)}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            >
              <X size={20} />
            </button>
          </div>

          <div className="space-y-5 p-5">
            <div>
              <p className="mb-3 text-sm font-semibold text-gray-800">
                Select destination days
              </p>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {days
                  .filter((day) => day !== selectedDay)
                  .map((day) => (
                    <label
                      key={day}
                      className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm transition ${
                        copyDays.includes(day)
                          ? "border-green-500 bg-green-50 text-green-800"
                          : "border-gray-200 text-gray-700"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={copyDays.includes(day)}
                        onChange={() => toggleCopyDay(day)}
                        className="accent-green-700"
                      />
                      {day}
                    </label>
                  ))}
              </div>
            </div>

            <div>
              <p className="mb-3 text-sm font-semibold text-gray-800">
                How should the menu be updated?
              </p>

              <div className="space-y-2">
                <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-gray-200 p-3">
                  <input
                    type="radio"
                    name="copyMode"
                    checked={copyMode === "replace"}
                    onChange={() => setCopyMode("replace")}
                    className="mt-1 accent-green-700"
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      Replace existing menu
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Remove the destination day's existing items and copy
                      this day's complete menu.
                    </p>
                  </div>
                </label>

                <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-gray-200 p-3">
                  <input
                    type="radio"
                    name="copyMode"
                    checked={copyMode === "merge"}
                    onChange={() => setCopyMode("merge")}
                    className="mt-1 accent-green-700"
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      Add to existing menu
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Keep existing items and add missing items from this day.
                    </p>
                  </div>
                </label>
              </div>
            </div>

            <div className="rounded-lg bg-yellow-50 p-3 text-xs text-yellow-800">
              <div className="flex items-start gap-2">
                <AlertTriangle size={16} className="shrink-0" />
                <p>
                  This updates the selected days in your weekly schedule.
                  Save the menu afterward to keep these changes in browser
                  storage.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowCopyModal(false)}
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700"
              >
                Cancel
              </button>

              <button
                onClick={copyMenuToDays}
                disabled={copyDays.length === 0}
                className="inline-flex items-center gap-2 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Copy size={16} />
                Copy Menu
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Modal({ children, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-xl">
        {children}
      </div>
    </div>
  );
}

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
          <p className="text-sm text-gray-500">{title}</p>
          <h2 className="mt-2 text-2xl font-bold text-gray-900">{value}</h2>
        </div>
        <div className={`rounded-xl p-3 ${colors[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
