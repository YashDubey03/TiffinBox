
import mongoose from "mongoose";
import Order from "../../models/Order.js";
import User from "../../models/User.js";

// ==========================================
// HELPER: ESCAPE SEARCH REGEX
// ==========================================

const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

// ==========================================
// 1. GET ALL SHOP CUSTOMERS
// ==========================================

export const getShopCustomers = async (req, res) => {
  try {
    const shopId = req.shop._id;

    const {
      search = "",
      status = "All",
      page = 1,
      limit = 20,
    } = req.query;

    const pageNumber = Math.max(1, Number(page) || 1);
    const pageLimit = Math.min(100, Math.max(1, Number(limit) || 20));

    const skip = (pageNumber - 1) * pageLimit;

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    // --------------------------------------
    // CUSTOMER AGGREGATION
    // --------------------------------------

    const pipeline = [
      {
        $match: {
          shopId: new mongoose.Types.ObjectId(shopId),
        },
      },

      // Latest orders first
      {
        $sort: {
          createdAt: -1,
        },
      },

      // Group orders by customer
      {
        $group: {
          _id: "$customerId",

          totalOrders: {
            $sum: 1,
          },

          completedOrders: {
            $sum: {
              $cond: [
                { $eq: ["$status", "Completed"] },
                1,
                0,
              ],
            },
          },

          totalSpent: {
            $sum: {
              $cond: [
                { $eq: ["$status", "Completed"] },
                "$totalAmount",
                0,
              ],
            },
          },

          // Latest order details
          orderCustomerName: {
            $first: "$customerName",
          },

          orderCustomerPhone: {
            $first: "$customerPhone",
          },

          latestAddress: {
            $first: "$deliveryAddress",
          },

          lastOrderAt: {
            $first: "$createdAt",
          },

          // Latest completed order
          lastCompletedOrderAt: {
            $max: {
              $cond: [
                { $eq: ["$status", "Completed"] },
                "$createdAt",
                null,
              ],
            },
          },
        },
      },

      // --------------------------------------
      // FETCH USER DETAILS
      // --------------------------------------

      {
        $lookup: {
          from: User.collection.name,
          localField: "_id",
          foreignField: "_id",
          as: "user",
        },
      },

      {
        $unwind: {
          path: "$user",
          preserveNullAndEmptyArrays: true,
        },
      },

      // --------------------------------------
      // PREPARE CUSTOMER DATA
      // --------------------------------------

      {
        $addFields: {
          name: {
            $ifNull: [
              "$user.name",
              "$orderCustomerName",
            ],
          },

          phone: {
            $ifNull: [
              "$user.phone",
              "$orderCustomerPhone",
            ],
          },

          email: {
            $ifNull: ["$user.email", ""],
          },

          profileImage: {
            $ifNull: ["$user.profileImage", ""],
          },

          joinedAt: "$user.createdAt",

          status: {
            $cond: [
              {
                $and: [
                  {
                    $ne: [
                      "$lastCompletedOrderAt",
                      null,
                    ],
                  },
                  {
                    $gte: [
                      "$lastCompletedOrderAt",
                      thirtyDaysAgo,
                    ],
                  },
                ],
              },
              "Active",
              "Inactive",
            ],
          },
        },
      },
    ];

    // --------------------------------------
    // SEARCH FILTER
    // --------------------------------------

    const customerMatch = {};

    if (search.trim()) {
      const searchRegex = {
        $regex: escapeRegex(search.trim()),
        $options: "i",
      };

      customerMatch.$or = [
        { name: searchRegex },
        { phone: searchRegex },
        { email: searchRegex },
      ];
    }

    // --------------------------------------
    // STATUS FILTER
    // --------------------------------------

    if (["Active", "Inactive"].includes(status)) {
      customerMatch.status = status;
    }

    // --------------------------------------
    // FACET: STATS + CUSTOMER LIST
    // --------------------------------------

    pipeline.push({
      $facet: {
        stats: [
          {
            $group: {
              _id: null,

              totalCustomers: {
                $sum: 1,
              },

              activeCustomers: {
                $sum: {
                  $cond: [
                    { $eq: ["$status", "Active"] },
                    1,
                    0,
                  ],
                },
              },

              totalOrders: {
                $sum: "$totalOrders",
              },

              totalRevenue: {
                $sum: "$totalSpent",
              },
            },
          },
        ],

        customers: [
          ...(Object.keys(customerMatch).length
            ? [{ $match: customerMatch }]
            : []),

          {
            $sort: {
              lastOrderAt: -1,
            },
          },

          {
            $skip: skip,
          },

          {
            $limit: pageLimit,
          },

          {
            $project: {
              _id: 1,
              name: 1,
              phone: 1,
              email: 1,
              profileImage: 1,
              address: "$latestAddress",
              orders: "$totalOrders",
              completedOrders: 1,
              spent: "$totalSpent",
              joined: "$joinedAt",
              lastOrderAt: 1,
              lastCompletedOrderAt: 1,
              status: 1,
            },
          },
        ],

        filteredCount: [
          ...(Object.keys(customerMatch).length
            ? [{ $match: customerMatch }]
            : []),

          {
            $count: "total",
          },
        ],
      },
    });

    const result = await Order.aggregate(pipeline);

    const data = result[0] || {};

    const stats = data.stats?.[0] || {
      totalCustomers: 0,
      activeCustomers: 0,
      totalOrders: 0,
      totalRevenue: 0,
    };

    const totalFilteredCustomers =
      data.filteredCount?.[0]?.total || 0;

    // --------------------------------------
    // RESPONSE
    // --------------------------------------

    return res.status(200).json({
      success: true,
      message: "Customers fetched successfully.",

      stats,

      customers: data.customers || [],

      pagination: {
        totalCustomers: totalFilteredCustomers,
        currentPage: pageNumber,
        totalPages: Math.ceil(
          totalFilteredCustomers / pageLimit
        ),
        limit: pageLimit,
      },
    });

  } catch (error) {
    console.error("Get Shop Customers Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch customers.",
      error: error.message,
    });
  }
};

// ==========================================
// 2. GET SINGLE CUSTOMER DETAILS
// ==========================================

export const getSingleShopCustomer = async (req, res) => {
  try {
    const { customerId } = req.params;

    const shopId = req.shop._id;

    if (!mongoose.Types.ObjectId.isValid(customerId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Customer ID.",
      });
    }

    // --------------------------------------
    // FIND CUSTOMER'S ORDERS FOR THIS SHOP
    // --------------------------------------

    const orders = await Order.find({
      shopId,
      customerId,
    })
      .select(
        "orderNumber items totalAmount subtotal deliveryCharge paymentMethod paymentStatus status orderType deliveryAddress createdAt"
      )
      .sort({ createdAt: -1 })
      .lean();

    if (!orders.length) {
      return res.status(404).json({
        success: false,
        message: "Customer not found for this shop.",
      });
    }

    // --------------------------------------
    // FETCH USER
    // --------------------------------------

    const customer = await User.findById(customerId)
      .select("name email phone profileImage createdAt")
      .lean();

    // --------------------------------------
    // CALCULATE CUSTOMER STATISTICS
    // --------------------------------------

    const totalOrders = orders.length;

    const completedOrders = orders.filter(
      (order) => order.status === "Completed"
    );

    const totalSpent = completedOrders.reduce(
      (total, order) => total + order.totalAmount,
      0
    );

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const lastCompletedOrder = completedOrders[0];

    const isActive =
      lastCompletedOrder &&
      new Date(lastCompletedOrder.createdAt) >= thirtyDaysAgo;

    // --------------------------------------
    // RESPONSE
    // --------------------------------------

    return res.status(200).json({
      success: true,
      message: "Customer details fetched successfully.",

      customer: {
        _id: customerId,

        name: customer?.name || orders[0].customerName,

        phone: customer?.phone || orders[0].customerPhone,

        email: customer?.email || "",

        profileImage: customer?.profileImage || "",

        address: orders[0].deliveryAddress,

        joined: customer?.createdAt || null,

        orders: totalOrders,

        completedOrders: completedOrders.length,

        spent: totalSpent,

        status: isActive ? "Active" : "Inactive",

        lastOrderAt: orders[0].createdAt,

        lastCompletedOrderAt:
          lastCompletedOrder?.createdAt || null,
      },

      recentOrders: orders.slice(0, 10),
    });

  } catch (error) {
    console.error("Get Single Shop Customer Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch customer details.",
      error: error.message,
    });
  }
};
