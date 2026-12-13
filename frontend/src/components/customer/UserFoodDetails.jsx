
// import { useState } from "react";
// import { Link, useNavigate, useParams } from "react-router-dom";
// import {
//   ArrowLeft,
//   ArrowRight,
//   BadgeCheck,
//   Bike,
//   Check,
//   ChefHat,
//   Clock3,
//   Heart,
//   Leaf,
//   MapPin,
//   Minus,
//   Plus,
//   ShieldCheck,
//   ShoppingCart,
//   Star,
//   Utensils,
//   Flame,
//   Info,
// } from "lucide-react";

// const foodItems = [
//   {
//     id: "101",
//     name: "Homestyle Veg Thali",
//     kitchen: "Maa Ka Kitchen",
//     kitchenId: "1",
//     category: "Thalis",
//     price: 149,
//     originalPrice: 179,
//     rating: 4.8,
//     reviews: 125,
//     deliveryTime: "25–35 min",
//     deliveryFee: 20,
//     description:
//       "A wholesome homemade Indian thali prepared with fresh ingredients. Enjoy soft rotis, seasonal vegetables, dal, steamed rice and fresh salad in one satisfying meal.",
//     image:
//       "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1200",
//     gallery: [
//       "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1200",
//       "https://images.unsplash.com/photo-1547592180-85f173990554?w=1200",
//       "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1200",
//     ],
//     ingredients: [
//       "Fresh seasonal vegetables",
//       "Whole wheat flour",
//       "Yellow lentils",
//       "Steamed basmati rice",
//       "Fresh salad",
//       "Indian spices",
//     ],
//     includes: [
//       "4 Fresh Rotis",
//       "1 Seasonal Sabzi",
//       "1 Dal",
//       "Steamed Rice",
//       "Fresh Salad",
//       "Pickle",
//     ],
//     customizations: [
//       {
//         title: "Roti preference",
//         options: [
//           { name: "Regular Roti", price: 0 },
//           { name: "Extra Butter Roti", price: 10 },
//         ],
//       },
//       {
//         title: "Spice level",
//         options: [
//           { name: "Mild", price: 0 },
//           { name: "Medium", price: 0 },
//           { name: "Spicy", price: 0 },
//         ],
//       },
//     ],
//     popular: true,
//     veg: true,
//     calories: "Approx. 550 kcal",
//   },
//   {
//     id: "102",
//     name: "Masala Dosa",
//     kitchen: "South Spice Kitchen",
//     kitchenId: "3",
//     category: "South Indian",
//     price: 89,
//     originalPrice: 109,
//     rating: 4.7,
//     reviews: 98,
//     deliveryTime: "25–40 min",
//     deliveryFee: 20,
//     description:
//       "A crispy golden dosa filled with delicious spiced potato masala. Served with coconut chutney and freshly prepared sambar.",
//     image:
//       "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=1200",
//     gallery: [
//       "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=1200",
//       "https://images.unsplash.com/photo-1630383249896-424e482df921?w=1200",
//     ],
//     ingredients: [
//       "Rice batter",
//       "Urad dal",
//       "Potatoes",
//       "Onions",
//       "Mustard seeds",
//       "Curry leaves",
//     ],
//     includes: [
//       "1 Masala Dosa",
//       "Coconut Chutney",
//       "Sambar",
//     ],
//     customizations: [
//       {
//         title: "Dosa type",
//         options: [
//           { name: "Regular", price: 0 },
//           { name: "Extra Crispy", price: 10 },
//           { name: "Butter Dosa", price: 20 },
//         ],
//       },
//       {
//         title: "Chutney",
//         options: [
//           { name: "Regular Chutney", price: 0 },
//           { name: "Extra Chutney", price: 10 },
//         ],
//       },
//     ],
//     popular: true,
//     veg: true,
//     calories: "Approx. 350 kcal",
//   },
//   {
//     id: "103",
//     name: "Protein Power Bowl",
//     kitchen: "Healthy Bites",
//     kitchenId: "2",
//     category: "Healthy Food",
//     price: 179,
//     originalPrice: 199,
//     rating: 4.6,
//     reviews: 76,
//     deliveryTime: "20–30 min",
//     deliveryFee: 25,
//     description:
//       "A balanced and refreshing meal bowl made with nutritious ingredients, fresh vegetables and protein-rich additions. A great choice for a satisfying lunch.",
//     image:
//       "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200",
//     gallery: [
//       "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200",
//       "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1200",
//     ],
//     ingredients: [
//       "Fresh lettuce",
//       "Chickpeas",
//       "Cucumber",
//       "Cherry tomatoes",
//       "Sweet corn",
//       "House dressing",
//     ],
//     includes: [
//       "Fresh Vegetable Bowl",
//       "Protein-rich Toppings",
//       "House Dressing",
//     ],
//     customizations: [
//       {
//         title: "Dressing",
//         options: [
//           { name: "Lemon Dressing", price: 0 },
//           { name: "Creamy Dressing", price: 15 },
//         ],
//       },
//       {
//         title: "Add-ons",
//         options: [
//           { name: "No Add-ons", price: 0 },
//           { name: "Extra Chickpeas", price: 20 },
//           { name: "Extra Paneer", price: 35 },
//         ],
//       },
//     ],
//     popular: true,
//     veg: true,
//     calories: "Approx. 420 kcal",
//   },
//   {
//     id: "104",
//     name: "Paneer Butter Masala",
//     kitchen: "The Punjabi Tadka",
//     kitchenId: "5",
//     category: "Paneer Specials",
//     price: 169,
//     originalPrice: 189,
//     rating: 4.8,
//     reviews: 112,
//     deliveryTime: "30–40 min",
//     deliveryFee: 25,
//     description:
//       "Soft paneer cubes cooked in a rich, creamy tomato-based gravy with aromatic Punjabi spices. A delicious choice for lunch or dinner.",
//     image:
//       "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=1200",
//     gallery: [
//       "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=1200",
//       "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=1200",
//     ],
//     ingredients: [
//       "Fresh paneer",
//       "Tomatoes",
//       "Butter",
//       "Fresh cream",
//       "Cashews",
//       "Punjabi spices",
//     ],
//     includes: ["Paneer Butter Masala", "Gravy"],
//     customizations: [
//       {
//         title: "Portion size",
//         options: [
//           { name: "Regular", price: 0 },
//           { name: "Large", price: 60 },
//         ],
//       },
//       {
//         title: "Spice level",
//         options: [
//           { name: "Mild", price: 0 },
//           { name: "Medium", price: 0 },
//           { name: "Spicy", price: 0 },
//         ],
//       },
//     ],
//     popular: true,
//     veg: true,
//     calories: "Approx. 480 kcal",
//   },
//   {
//     id: "105",
//     name: "Dal Tadka Rice",
//     kitchen: "Maa Ka Kitchen",
//     kitchenId: "1",
//     category: "Rice & Combos",
//     price: 99,
//     originalPrice: 119,
//     rating: 4.7,
//     reviews: 87,
//     deliveryTime: "25–35 min",
//     deliveryFee: 20,
//     description:
//       "Comforting yellow dal cooked with traditional spices and finished with a flavourful tadka. Served with steamed rice.",
//     image:
//       "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1200",
//     gallery: [
//       "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1200",
//     ],
//     ingredients: [
//       "Yellow lentils",
//       "Steamed rice",
//       "Tomatoes",
//       "Garlic",
//       "Cumin seeds",
//       "Indian spices",
//     ],
//     includes: ["Dal Tadka", "Steamed Rice"],
//     customizations: [
//       {
//         title: "Rice preference",
//         options: [
//           { name: "Regular Rice", price: 0 },
//           { name: "Extra Rice", price: 20 },
//         ],
//       },
//       {
//         title: "Spice level",
//         options: [
//           { name: "Mild", price: 0 },
//           { name: "Medium", price: 0 },
//           { name: "Spicy", price: 0 },
//         ],
//       },
//     ],
//     popular: false,
//     veg: true,
//     calories: "Approx. 390 kcal",
//   },
//   {
//     id: "106",
//     name: "Aloo Paratha",
//     kitchen: "Ghar Jaisa Khana",
//     kitchenId: "6",
//     category: "Breakfast",
//     price: 69,
//     originalPrice: 79,
//     rating: 4.5,
//     reviews: 65,
//     deliveryTime: "20–30 min",
//     deliveryFee: 20,
//     description:
//       "Traditional whole wheat paratha stuffed with a delicious spiced potato filling. Served with curd and pickle.",
//     image:
//       "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=1200",
//     gallery: [
//       "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=1200",
//     ],
//     ingredients: [
//       "Whole wheat flour",
//       "Potatoes",
//       "Coriander",
//       "Green chilli",
//       "Indian spices",
//     ],
//     includes: ["2 Aloo Parathas", "Curd", "Pickle"],
//     customizations: [
//       {
//         title: "Paratha style",
//         options: [
//           { name: "Regular", price: 0 },
//           { name: "Extra Butter", price: 10 },
//         ],
//       },
//       {
//         title: "Spice level",
//         options: [
//           { name: "Mild", price: 0 },
//           { name: "Medium", price: 0 },
//           { name: "Spicy", price: 0 },
//         ],
//       },
//     ],
//     popular: false,
//     veg: true,
//     calories: "Approx. 320 kcal",
//   },
//   {
//     id: "107",
//     name: "Chole Bhature",
//     kitchen: "The Punjabi Tadka",
//     kitchenId: "5",
//     category: "Snacks",
//     price: 119,
//     originalPrice: 139,
//     rating: 4.6,
//     reviews: 91,
//     deliveryTime: "30–40 min",
//     deliveryFee: 25,
//     description:
//       "Spicy Punjabi chickpea curry served with fluffy, freshly prepared bhature. A filling meal for any time of day.",
//     image:
//       "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=1200",
//     gallery: [
//       "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=1200",
//     ],
//     ingredients: [
//       "Chickpeas",
//       "Onions",
//       "Tomatoes",
//       "Wheat flour",
//       "Ginger",
//       "Punjabi spices",
//     ],
//     includes: ["Chole", "2 Bhature", "Pickle"],
//     customizations: [
//       {
//         title: "Bhature quantity",
//         options: [
//           { name: "2 Bhature", price: 0 },
//           { name: "3 Bhature", price: 25 },
//         ],
//       },
//       {
//         title: "Spice level",
//         options: [
//           { name: "Mild", price: 0 },
//           { name: "Medium", price: 0 },
//           { name: "Spicy", price: 0 },
//         ],
//       },
//     ],
//     popular: false,
//     veg: true,
//     calories: "Approx. 600 kcal",
//   },
//   {
//     id: "108",
//     name: "Regular Dabba",
//     kitchen: "Daily Dabba House",
//     kitchenId: "4",
//     category: "Daily Meals",
//     price: 89,
//     originalPrice: 99,
//     rating: 4.5,
//     reviews: 73,
//     deliveryTime: "30–40 min",
//     deliveryFee: 15,
//     description:
//       "An affordable everyday meal with fresh rotis, seasonal sabzi, dal and rice. Perfect for your regular lunch.",
//     image:
//       "https://images.unsplash.com/photo-1547592180-85f173990554?w=1200",
//     gallery: [
//       "https://images.unsplash.com/photo-1547592180-85f173990554?w=1200",
//     ],
//     ingredients: [
//       "Whole wheat flour",
//       "Seasonal vegetables",
//       "Yellow lentils",
//       "Rice",
//       "Indian spices",
//     ],
//     includes: ["4 Rotis", "Seasonal Sabzi", "Dal", "Rice"],
//     customizations: [
//       {
//         title: "Roti preference",
//         options: [
//           { name: "Regular Roti", price: 0 },
//           { name: "Extra Roti", price: 10 },
//         ],
//       },
//       {
//         title: "Spice level",
//         options: [
//           { name: "Mild", price: 0 },
//           { name: "Medium", price: 0 },
//           { name: "Spicy", price: 0 },
//         ],
//       },
//     ],
//     popular: false,
//     veg: true,
//     calories: "Approx. 500 kcal",
//   },
// ];

// const reviews = [
//   {
//     name: "Ananya Sharma",
//     initials: "AS",
//     rating: 5,
//     date: "2 days ago",
//     comment:
//       "Really delicious food! Freshly prepared and the quantity was very good.",
//   },
//   {
//     name: "Rahul Verma",
//     initials: "RV",
//     rating: 4,
//     date: "5 days ago",
//     comment:
//       "Good taste and packaging. Delivery was also quite quick.",
//   },
//   {
//     name: "Priya Singh",
//     initials: "PS",
//     rating: 5,
//     date: "1 week ago",
//     comment:
//       "Loved it! It tasted just like homemade food. Will order again.",
//   },
// ];

// function readCart() {
//   try {
//     return JSON.parse(localStorage.getItem("tiffinbox_cart") || "[]");
//   } catch {
//     return [];
//   }
// }

// export default function UserFoodDetails() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const food = foodItems.find((item) => item.id === id);

//   const [selectedImage, setSelectedImage] = useState(0);
//   const [quantity, setQuantity] = useState(1);
//   const [favourite, setFavourite] = useState(false);
//   const [cart, setCart] = useState(readCart);
//   const [notification, setNotification] = useState("");
//   const [selectedOptions, setSelectedOptions] = useState(() => {
//     if (!food) return {};
//     return Object.fromEntries(
//       food.customizations.map((group) => [
//         group.title,
//         group.options[0].name,
//       ]),
//     );
//   });

//   if (!food) {
//     return (
//       <div className="flex min-h-screen flex-col items-center justify-center bg-[#f8faf8] px-5 text-center">
//         <div className="rounded-full bg-green-100 p-5 text-green-700">
//           <Utensils size={40} />
//         </div>
//         <h1 className="mt-5 text-2xl font-bold text-gray-900">
//           Food item not found
//         </h1>
//         <p className="mt-2 text-sm text-gray-500">
//           This food item may have been removed or the link is incorrect.
//         </p>
//         <Link
//           to="/user/categories"
//           className="mt-6 rounded-xl bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
//         >
//           Browse Categories
//         </Link>
//       </div>
//     );
//   }

//   const cartCount = cart.reduce(
//     (total, item) => total + item.quantity,
//     0,
//   );

//   const customizationTotal = food.customizations.reduce(
//     (total, group) => {
//       const selected = group.options.find(
//         (option) => option.name === selectedOptions[group.title],
//       );
//       return total + (selected?.price || 0);
//     },
//     0,
//   );

//   const unitPrice = food.price + customizationTotal;
//   const itemTotal = unitPrice * quantity;

//   const showNotification = (message) => {
//     setNotification(message);
//     window.setTimeout(() => setNotification(""), 2200);
//   };

//   const addToCart = () => {
//     const updatedCart = [...cart];

//     const customizationLabel = Object.entries(selectedOptions)
//       .map(([key, value]) => `${key}: ${value}`)
//       .join(", ");

//     const existing = updatedCart.find(
//       (item) =>
//         item.id === food.id &&
//         item.kitchenId === food.kitchenId &&
//         item.customizationLabel === customizationLabel,
//     );

//     if (existing) {
//       existing.quantity += quantity;
//     } else {
//       updatedCart.push({
//         id: food.id,
//         name: food.name,
//         price: unitPrice,
//         image: food.image,
//         quantity,
//         kitchenId: food.kitchenId,
//         kitchenName: food.kitchen,
//         customizationLabel,
//       });
//     }

//     setCart(updatedCart);
//     localStorage.setItem("tiffinbox_cart", JSON.stringify(updatedCart));
//     showNotification(`${food.name} added to cart`);
//   };

//   return (
//     <div className="min-h-screen bg-[#f8faf8] text-gray-800">
//       {/* Navbar */}
//       <nav className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur">
//         <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
//           <Link to="/user/dashboard" className="flex items-center gap-2">
//             <div className="rounded-xl bg-green-700 p-2 text-white">
//               <Utensils size={21} />
//             </div>
//             <span className="text-xl font-extrabold text-green-800">
//               TiffinBox
//             </span>
//           </Link>

//           <div className="hidden items-center gap-7 text-sm font-medium text-gray-600 md:flex">
//             <Link to="/user/dashboard" className="hover:text-green-700">
//               Home
//             </Link>
//             <Link to="/user/kitchens" className="hover:text-green-700">
//               Kitchens
//             </Link>
//             <Link to="/user/categories" className="hover:text-green-700">
//               Categories
//             </Link>
//             <Link to="/user/daily-menu" className="hover:text-green-700">
//               Daily Menu
//             </Link>
//             <Link to="/user/plans" className="hover:text-green-700">
//               Meal Plans
//             </Link>
//           </div>

//           <div className="flex items-center gap-3">
//             <Link
//               to="/user/cart"
//               className="relative rounded-xl border border-gray-200 p-2.5 hover:bg-green-50"
//             >
//               <ShoppingCart size={20} />
//               {cartCount > 0 && (
//                 <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-green-700 px-1 text-xs font-bold text-white">
//                   {cartCount}
//                 </span>
//               )}
//             </Link>
//             <Link
//               to="/user/profile"
//               className="hidden rounded-full bg-green-100 px-3 py-2 text-sm font-semibold text-green-800 sm:block"
//             >
//               My Account
//             </Link>
//           </div>
//         </div>
//       </nav>

//       {notification && (
//         <div className="fixed right-5 top-20 z-50 flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-medium text-white shadow-xl">
//           <Check size={17} className="text-green-400" />
//           {notification}
//         </div>
//       )}

//       <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
//         {/* Breadcrumb */}
//         <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-500">
//           <Link to="/user/dashboard" className="hover:text-green-700">
//             Home
//           </Link>
//           <span>/</span>
//           <Link to="/user/categories" className="hover:text-green-700">
//             Categories
//           </Link>
//           <span>/</span>
//           <span className="font-semibold text-gray-800">{food.name}</span>
//         </div>

//         {/* Product section */}
//         <section className="grid gap-8 lg:grid-cols-2">
//           {/* Images */}
//           <div>
//             <div className="relative h-80 overflow-hidden rounded-3xl bg-white sm:h-[460px]">
//               <img
//                 src={food.gallery[selectedImage]}
//                 alt={food.name}
//                 className="h-full w-full object-cover"
//               />

//               {food.popular && (
//                 <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-orange-500 px-4 py-2 text-xs font-bold text-white shadow">
//                   <Flame size={15} />
//                   CUSTOMER FAVOURITE
//                 </span>
//               )}

//               <button
//                 onClick={() => setFavourite(!favourite)}
//                 aria-label="Toggle favourite"
//                 className="absolute right-5 top-5 rounded-full bg-white p-3 text-gray-600 shadow hover:text-red-500"
//               >
//                 <Heart
//                   size={22}
//                   className={favourite ? "fill-red-500 text-red-500" : ""}
//                 />
//               </button>
//             </div>

//             <div className="mt-4 flex gap-3 overflow-x-auto">
//               {food.gallery.map((image, index) => (
//                 <button
//                   key={image}
//                   onClick={() => setSelectedImage(index)}
//                   className={`h-20 w-24 shrink-0 overflow-hidden rounded-xl border-2 ${
//                     selectedImage === index
//                       ? "border-green-700"
//                       : "border-transparent"
//                   }`}
//                 >
//                   <img
//                     src={image}
//                     alt={`${food.name} view ${index + 1}`}
//                     className="h-full w-full object-cover"
//                   />
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Details */}
//           <div>
//             <div className="flex flex-wrap items-center gap-2">
//               <span className="rounded-full bg-green-100 px-3 py-1.5 text-xs font-bold text-green-800">
//                 {food.category}
//               </span>
//               {food.veg && (
//                 <span className="flex items-center gap-1 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
//                   <Leaf size={13} /> Vegetarian
//                 </span>
//               )}
//             </div>

//             <h1 className="mt-4 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
//               {food.name}
//             </h1>

//             <div className="mt-4 flex flex-wrap items-center gap-3">
//               <span className="flex items-center gap-1 rounded-lg bg-green-700 px-3 py-1.5 text-sm font-bold text-white">
//                 <Star size={14} fill="currentColor" />
//                 {food.rating}
//               </span>
//               <span className="text-sm text-gray-500">
//                 {food.reviews} customer reviews
//               </span>
//               <span className="text-gray-300">•</span>
//               <span className="text-sm text-gray-500">
//                 {food.calories}
//               </span>
//             </div>

//             <div className="mt-5 flex items-center gap-3">
//               <span className="text-3xl font-extrabold text-gray-900">
//                 ₹{food.price}
//               </span>
//               <span className="text-lg text-gray-400 line-through">
//                 ₹{food.originalPrice}
//               </span>
//               <span className="rounded-lg bg-green-100 px-3 py-1.5 text-xs font-bold text-green-800">
//                 SAVE ₹{food.originalPrice - food.price}
//               </span>
//             </div>

//             <p className="mt-5 text-sm leading-7 text-gray-600">
//               {food.description}
//             </p>

//             {/* Kitchen */}
//             <Link
//               to={`/user/kitchens/${food.kitchenId}`}
//               className="mt-6 flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-4 transition hover:border-green-300 hover:shadow-sm"
//             >
//               <div className="flex items-center gap-3">
//                 <div className="rounded-xl bg-green-100 p-3 text-green-700">
//                   <ChefHat size={23} />
//                 </div>
//                 <div>
//                   <p className="text-xs text-gray-500">Prepared by</p>
//                   <p className="mt-1 font-bold text-gray-900">
//                     {food.kitchen}
//                   </p>
//                   <p className="mt-1 flex items-center gap-1 text-xs text-green-700">
//                     <BadgeCheck size={13} />
//                     View cloud kitchen
//                   </p>
//                 </div>
//               </div>
//               <ArrowRight size={20} className="text-green-700" />
//             </Link>

//             {/* Delivery */}
//             <div className="mt-4 grid grid-cols-2 gap-3">
//               <div className="rounded-xl bg-white p-4">
//                 <div className="flex items-center gap-2 text-green-700">
//                   <Clock3 size={19} />
//                   <span className="text-xs font-semibold">Delivery time</span>
//                 </div>
//                 <p className="mt-2 font-bold text-gray-900">
//                   {food.deliveryTime}
//                 </p>
//               </div>
//               <div className="rounded-xl bg-white p-4">
//                 <div className="flex items-center gap-2 text-green-700">
//                   <Bike size={19} />
//                   <span className="text-xs font-semibold">Delivery fee</span>
//                 </div>
//                 <p className="mt-2 font-bold text-gray-900">
//                   ₹{food.deliveryFee}
//                 </p>
//               </div>
//             </div>

//             {/* Customizations */}
//             <div className="mt-7 space-y-5">
//               <div>
//                 <h2 className="text-lg font-bold text-gray-900">
//                   Customize your meal
//                 </h2>
//                 <p className="mt-1 text-xs text-gray-500">
//                   Choose your preferred options before adding to cart.
//                 </p>
//               </div>

//               {food.customizations.map((group) => (
//                 <div
//                   key={group.title}
//                   className="rounded-2xl border border-gray-200 bg-white p-4"
//                 >
//                   <h3 className="font-bold text-gray-800">{group.title}</h3>

//                   <div className="mt-3 space-y-3">
//                     {group.options.map((option) => (
//                       <label
//                         key={option.name}
//                         className="flex cursor-pointer items-center justify-between gap-3 text-sm"
//                       >
//                         <span className="flex items-center gap-3">
//                           <input
//                             type="radio"
//                             name={group.title}
//                             checked={
//                               selectedOptions[group.title] === option.name
//                             }
//                             onChange={() =>
//                               setSelectedOptions((previous) => ({
//                                 ...previous,
//                                 [group.title]: option.name,
//                               }))
//                             }
//                             className="h-4 w-4 accent-green-700"
//                           />
//                           <span className="text-gray-700">
//                             {option.name}
//                           </span>
//                         </span>
//                         <span className="font-semibold text-gray-700">
//                           {option.price > 0
//                             ? `+₹${option.price}`
//                             : "Included"}
//                         </span>
//                       </label>
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Quantity and Add to Cart */}
//             <div className="mt-7 rounded-2xl border border-gray-200 bg-white p-5">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="font-bold text-gray-900">Quantity</p>
//                   <p className="mt-1 text-xs text-gray-500">
//                     Select how many you want
//                   </p>
//                 </div>

//                 <div className="flex items-center gap-4 rounded-xl bg-green-50 p-2">
//                   <button
//                     onClick={() => setQuantity((value) => Math.max(1, value - 1))}
//                     disabled={quantity === 1}
//                     className="rounded-lg bg-white p-2 text-green-800 shadow-sm disabled:opacity-40"
//                     aria-label="Decrease quantity"
//                   >
//                     <Minus size={17} />
//                   </button>
//                   <span className="min-w-5 text-center font-bold text-gray-900">
//                     {quantity}
//                   </span>
//                   <button
//                     onClick={() => setQuantity((value) => value + 1)}
//                     className="rounded-lg bg-white p-2 text-green-800 shadow-sm"
//                     aria-label="Increase quantity"
//                   >
//                     <Plus size={17} />
//                   </button>
//                 </div>
//               </div>

//               <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
//                 <span className="text-sm font-medium text-gray-600">
//                   Item total
//                 </span>
//                 <span className="text-xl font-extrabold text-gray-900">
//                   ₹{itemTotal}
//                 </span>
//               </div>

//               <button
//                 onClick={addToCart}
//                 className="mt-4 flex w-full items-center justify-center gap-3 rounded-xl bg-green-700 px-5 py-4 font-bold text-white shadow-sm transition hover:bg-green-800"
//               >
//                 <ShoppingCart size={19} />
//                 Add {quantity} to Cart · ₹{itemTotal}
//               </button>
//             </div>

//             <div className="mt-4 flex items-start gap-3 rounded-xl bg-green-50 p-4 text-sm text-green-800">
//               <ShieldCheck size={19} className="mt-0.5 shrink-0" />
//               <p>
//                 Freshly prepared by the kitchen. Food and customization
//                 information shown here is sample demo content.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* Ingredients and what's included */}
//         <section className="mt-14 grid gap-6 md:grid-cols-2">
//           <div className="rounded-2xl border border-gray-100 bg-white p-6">
//             <div className="flex items-center gap-3">
//               <div className="rounded-xl bg-green-100 p-3 text-green-700">
//                 <Leaf size={22} />
//               </div>
//               <h2 className="text-xl font-bold text-gray-900">
//                 Ingredients
//               </h2>
//             </div>

//             <div className="mt-5 grid grid-cols-2 gap-3">
//               {food.ingredients.map((ingredient) => (
//                 <div
//                   key={ingredient}
//                   className="flex items-center gap-2 text-sm text-gray-600"
//                 >
//                   <Check size={16} className="shrink-0 text-green-700" />
//                   {ingredient}
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="rounded-2xl border border-gray-100 bg-white p-6">
//             <div className="flex items-center gap-3">
//               <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
//                 <Utensils size={22} />
//               </div>
//               <h2 className="text-xl font-bold text-gray-900">
//                 What's included
//               </h2>
//             </div>

//             <div className="mt-5 space-y-3">
//               {food.includes.map((item) => (
//                 <div
//                   key={item}
//                   className="flex items-center gap-3 text-sm text-gray-600"
//                 >
//                   <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-700">
//                     <Check size={14} />
//                   </span>
//                   {item}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* Reviews */}
//         <section className="mt-14">
//           <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
//             <div>
//               <p className="text-sm font-bold uppercase tracking-wider text-green-700">
//                 Customer feedback
//               </p>
//               <h2 className="mt-1 text-2xl font-extrabold text-gray-900">
//                 Food reviews
//               </h2>
//             </div>
//             <div className="flex items-center gap-2">
//               <Star
//                 size={22}
//                 className="fill-yellow-400 text-yellow-400"
//               />
//               <span className="text-2xl font-extrabold text-gray-900">
//                 {food.rating}
//               </span>
//               <span className="text-sm text-gray-500">
//                 ({food.reviews} reviews)
//               </span>
//             </div>
//           </div>

//           <div className="mt-5 grid gap-4 md:grid-cols-3">
//             {reviews.map((review) => (
//               <div
//                 key={review.name}
//                 className="rounded-2xl border border-gray-100 bg-white p-5"
//               >
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-800">
//                     {review.initials}
//                   </div>
//                   <div>
//                     <p className="font-bold text-gray-900">{review.name}</p>
//                     <p className="text-xs text-gray-400">{review.date}</p>
//                   </div>
//                 </div>

//                 <div className="mt-4 flex gap-1">
//                   {Array.from({ length: 5 }).map((_, index) => (
//                     <Star
//                       key={index}
//                       size={15}
//                       className={
//                         index < review.rating
//                           ? "fill-yellow-400 text-yellow-400"
//                           : "text-gray-200"
//                       }
//                     />
//                   ))}
//                 </div>

//                 <p className="mt-3 text-sm leading-6 text-gray-600">
//                   {review.comment}
//                 </p>
//               </div>
//             ))}
//           </div>

//           <Link
//             to="/user/reviews"
//             className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-green-700 hover:text-green-900"
//           >
//             View all reviews <ArrowRight size={16} />
//           </Link>
//         </section>

//         {/* Bottom navigation */}
//         <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 pt-7">
//           <button
//             onClick={() => navigate(-1)}
//             className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-green-700"
//           >
//             <ArrowLeft size={17} />
//             Go back
//           </button>

//           <Link
//             to="/user/categories"
//             className="flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-900"
//           >
//             Browse more food <ArrowRight size={17} />
//           </Link>
//         </div>
//       </main>

//       {/* Floating cart summary */}
//       {cartCount > 0 && (
//         <div className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-xl">
//           <div className="flex items-center justify-between gap-4 rounded-2xl bg-green-800 p-4 text-white shadow-2xl">
//             <div>
//               <p className="text-sm font-bold">
//                 {cartCount} item{cartCount > 1 ? "s" : ""} in cart
//               </p>
//               <p className="text-xs text-green-100">
//                 Your cart is ready
//               </p>
//             </div>
//             <Link
//               to="/user/cart"
//               className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-green-800 hover:bg-green-50"
//             >
//               View Cart <ArrowRight size={16} />
//             </Link>
//           </div>
//         </div>
//       )}

//       {/* Footer */}
//       <footer className="mt-14 border-t border-gray-200 bg-white py-8">
//         <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
//           <Link
//             to="/user/dashboard"
//             className="text-xl font-extrabold text-green-800"
//           >
//             TiffinBox
//           </Link>
//           <p className="text-xs text-gray-500">
//             © 2026 TiffinBox. Fresh food, delivered with care.
//           </p>
//           <Link
//             to="/user/support"
//             className="text-sm font-semibold text-green-700 hover:text-green-900"
//           >
//             Help & Support
//           </Link>
//         </div>
//       </footer>
//     </div>
//   );
// }





import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  ArrowLeft,
  ShoppingCart,
  Star,
  Plus,
  Minus,
  Heart,
  CheckCircle,
} from "lucide-react";

const foodItems = [
  {
    id: "101",
    name: "Homestyle Veg Thali",
    category: "Thali",
    price: 149,
    rating: 4.8,
    reviews: 124,
    kitchen: "Maa Ka Kitchen",
    kitchenId: 1,
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1000",
    description:
      "A delicious homemade Indian thali with fresh vegetables, dal, rice, chapati and salad.",
    ingredients: ["Dal", "Seasonal Sabzi", "Rice", "Chapati", "Salad"],
    isVeg: true,
  },
  {
    id: "102",
    name: "Masala Dosa",
    category: "South Indian",
    price: 99,
    rating: 4.7,
    reviews: 89,
    kitchen: "South Spice Kitchen",
    kitchenId: 3,
    image:
      "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=1000",
    description:
      "Crispy dosa filled with spiced potato masala, served with coconut chutney and sambar.",
    ingredients: ["Rice Batter", "Potato", "Spices", "Chutney", "Sambar"],
    isVeg: true,
  },
  {
    id: "103",
    name: "Protein Power Bowl",
    category: "Healthy Food",
    price: 179,
    rating: 4.9,
    reviews: 67,
    kitchen: "Healthy Bites",
    kitchenId: 2,
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000",
    description:
      "A nutritious bowl packed with fresh vegetables, protein-rich ingredients and a delicious dressing.",
    ingredients: ["Fresh Vegetables", "Protein", "Seeds", "Dressing"],
    isVeg: true,
  },
  {
    id: "104",
    name: "Paneer Butter Masala",
    category: "North Indian",
    price: 189,
    rating: 4.8,
    reviews: 156,
    kitchen: "The Punjabi Tadka",
    kitchenId: 5,
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=1000",
    description:
      "Soft paneer cubes cooked in a rich, creamy tomato and butter gravy.",
    ingredients: ["Paneer", "Tomato", "Cream", "Butter", "Spices"],
    isVeg: true,
  },
  {
    id: "105",
    name: "Dal Tadka Rice",
    category: "Rice Meals",
    price: 119,
    rating: 4.6,
    reviews: 92,
    kitchen: "Maa Ka Kitchen",
    kitchenId: 1,
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1000",
    description:
      "Comforting yellow dal tempered with Indian spices and served with steamed rice.",
    ingredients: ["Yellow Dal", "Rice", "Ghee", "Spices"],
    isVeg: true,
  },
  {
    id: "106",
    name: "Aloo Paratha",
    category: "Breakfast",
    price: 79,
    rating: 4.7,
    reviews: 74,
    kitchen: "Ghar Jaisa Khana",
    kitchenId: 6,
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=1000",
    description:
      "Freshly prepared stuffed potato paratha served with curd and pickle.",
    ingredients: ["Wheat Flour", "Potato", "Spices", "Curd", "Pickle"],
    isVeg: true,
  },
  {
    id: "107",
    name: "Chole Bhature",
    category: "North Indian",
    price: 129,
    rating: 4.8,
    reviews: 112,
    kitchen: "The Punjabi Tadka",
    kitchenId: 5,
    image:
      "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=1000",
    description:
      "Spicy Punjabi chickpea curry served with fluffy deep-fried bhature.",
    ingredients: ["Chickpeas", "Flour", "Tomato", "Onion", "Spices"],
    isVeg: true,
  },
  {
    id: "108",
    name: "Regular Dabba",
    category: "Thali",
    price: 129,
    rating: 4.5,
    reviews: 58,
    kitchen: "Daily Dabba House",
    kitchenId: 4,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=1000",
    description:
      "A simple everyday meal with dal, sabzi, roti and rice.",
    ingredients: ["Dal", "Sabzi", "Roti", "Rice"],
    isVeg: true,
  },
];

export default function UserFoodDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const food = foodItems.find((item) => item.id === id);

  const [quantity, setQuantity] = useState(1);
  const [favourite, setFavourite] = useState(false);
  const [message, setMessage] = useState("");

  if (!food) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
        <h2 className="text-2xl font-bold text-gray-800">
          Food item not found
        </h2>
        <button
          onClick={() => navigate("/user/categories")}
          className="mt-5 rounded-xl bg-green-600 px-6 py-3 text-white"
        >
          Back to Categories
        </button>
      </div>
    );
  }

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("tiffinbox_cart") || "[]");

    const existingIndex = cart.findIndex(
      (item) => String(item.id) === food.id
    );

    if (existingIndex !== -1) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({
        id: food.id,
        name: food.name,
        price: food.price,
        image: food.image,
        quantity,
        kitchenId: food.kitchenId,
        kitchenName: food.kitchen,
        customizationLabel: "Regular",
      });
    }

    localStorage.setItem("tiffinbox_cart", JSON.stringify(cart));
    setMessage("Item added to your cart!");

    window.setTimeout(() => setMessage(""), 2500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <button
            onClick={() => navigate("/user/categories")}
            className="flex items-center gap-2 text-gray-600 hover:text-green-700"
          >
            <ArrowLeft size={20} />
            Back
          </button>

          <h1
            onClick={() => navigate("/user/dashboard")}
            className="cursor-pointer text-2xl font-extrabold text-green-700"
          >
            TiffinBox
          </h1>

          <button
            onClick={() => navigate("/user/cart")}
            className="relative rounded-xl bg-green-50 p-3 text-green-700"
          >
            <ShoppingCart size={22} />
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-5 py-8">
        <div className="mb-6 text-sm text-gray-500">
          <button onClick={() => navigate("/user/dashboard")}>
            Home
          </button>
          {" / "}
          <button onClick={() => navigate("/user/categories")}>
            Categories
          </button>
          {" / "}
          <span className="font-semibold text-green-700">{food.name}</span>
        </div>

        {message && (
          <div className="mb-5 flex items-center gap-2 rounded-xl bg-green-100 p-4 text-green-800">
            <CheckCircle size={20} />
            {message}
          </div>
        )}

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Food Image */}
          <div className="relative">
            <img
              src={food.image}
              alt={food.name}
              className="h-[350px] w-full rounded-3xl object-cover shadow-sm md:h-[480px]"
            />

            <button
              onClick={() => setFavourite(!favourite)}
              className="absolute right-5 top-5 rounded-full bg-white p-3 shadow"
            >
              <Heart
                size={23}
                className={
                  favourite
                    ? "fill-red-500 text-red-500"
                    : "text-gray-600"
                }
              />
            </button>
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <span className="w-fit rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
              {food.category}
            </span>

            <h1 className="mt-4 text-3xl font-extrabold text-gray-900 md:text-4xl">
              {food.name}
            </h1>

            <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
              <Star size={18} className="fill-yellow-400 text-yellow-400" />
              <strong className="text-gray-900">{food.rating}</strong>
              <span>({food.reviews} reviews)</span>
              <span className="text-green-700">• Vegetarian</span>
            </div>

            <p className="mt-6 leading-7 text-gray-600">
              {food.description}
            </p>

            <div className="mt-7 rounded-2xl border bg-white p-5">
              <p className="text-sm text-gray-500">Prepared by</p>
              <h3 className="mt-1 text-lg font-bold text-gray-900">
                {food.kitchen}
              </h3>
              <button
                onClick={() => navigate(`/user/kitchens/${food.kitchenId}`)}
                className="mt-2 text-sm font-semibold text-green-700 hover:underline"
              >
                View Kitchen →
              </button>
            </div>

            <div className="mt-7">
              <p className="text-sm font-semibold text-gray-500">
                PRICE
              </p>
              <p className="mt-1 text-3xl font-extrabold text-green-700">
                ₹{food.price}
              </p>
            </div>

            {/* Quantity */}
            <div className="mt-7 flex items-center justify-between rounded-2xl border bg-white p-4">
              <div>
                <h3 className="font-bold text-gray-800">Quantity</h3>
                <p className="text-sm text-gray-500">
                  Select how many you want
                </p>
              </div>

              <div className="flex items-center gap-4">
                <button
                  disabled={quantity <= 1}
                  onClick={() => setQuantity(quantity - 1)}
                  className="rounded-lg border p-2 disabled:opacity-40"
                >
                  <Minus size={18} />
                </button>

                <span className="min-w-5 text-center font-bold">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="rounded-lg border p-2"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>

            {/* Total and cart */}
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex-1">
                <p className="text-sm text-gray-500">Total amount</p>
                <p className="text-2xl font-extrabold text-gray-900">
                  ₹{food.price * quantity}
                </p>
              </div>

              <button
                onClick={addToCart}
                className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-8 py-4 font-bold text-white transition hover:bg-green-700"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </button>
            </div>
          </div>
        </div>

        {/* Ingredients */}
        <section className="mt-14 rounded-3xl border bg-white p-7">
          <h2 className="text-2xl font-bold text-gray-900">
            Ingredients & What's Included
          </h2>

          <div className="mt-6 flex flex-wrap gap-3">
            {food.ingredients.map((ingredient) => (
              <span
                key={ingredient}
                className="rounded-full bg-green-50 px-5 py-3 text-sm font-medium text-green-800"
              >
                {ingredient}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-3xl border bg-white p-7">
          <h2 className="text-2xl font-bold text-gray-900">
            Customer Reviews
          </h2>
          <div className="mt-5 flex items-center gap-3">
            <Star className="fill-yellow-400 text-yellow-400" />
            <span className="text-2xl font-bold">{food.rating}/5</span>
            <span className="text-gray-500">
              Based on {food.reviews} reviews
            </span>
          </div>
          <p className="mt-4 text-gray-600">
            Customers enjoy this meal for its taste, freshness and
            homestyle preparation.
          </p>
        </section>
      </main>
    </div>
  );
}
