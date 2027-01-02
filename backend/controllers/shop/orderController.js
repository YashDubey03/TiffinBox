
import mongoose from "mongoose";
import Order from "../../models/Order.js";

// ==========================================
// 1. GET ALL SHOP ORDERS
// ==========================================

export const getShopOrders = async (req, res) => {
  try {
    const shopId = req.shop._id;

    const {
      status,
      search,
      page = 1,
      limit = 20,
    } = req.query;

    const filter = { shopId };

    // Status filter
    if (status && status !== "All") {
      filter.status = status;
    }

    // Search filter
    if (search && search.trim()) {
      const searchValue = search.trim();

      filter.$or = [
        {
          orderNumber: {
            $regex: searchValue,
            $options: "i",
          },
        },
        {
          customerName: {
            $regex: searchValue,
            $options: "i",
          },
        },
      ];
    }

    const pageNumber = Math.max(1, Number(page));
    const pageLimit = Math.min(100, Math.max(1, Number(limit)));

    const skip = (pageNumber - 1) * pageLimit;

    const [orders, totalOrders] = await Promise.all([
      Order.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(pageLimit)
        .lean(),

      Order.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      message: "Orders fetched successfully.",

      orders,

      pagination: {
        totalOrders,
        currentPage: pageNumber,
        totalPages: Math.ceil(totalOrders / pageLimit),
        limit: pageLimit,
      },
    });

  } catch (error) {
    console.error("Get Shop Orders Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch orders.",
      error: error.message,
    });
  }
};


// ==========================================
// 2. GET SINGLE ORDER
// ==========================================

export const getSingleOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const shopId = req.shop._id;

    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Order ID.",
      });
    }

    const order = await Order.findOne({
      _id: orderId,
      shopId,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    res.status(200).json({
      success: true,
      order,
    });

  } catch (error) {
    console.error("Get Single Order Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch order.",
      error: error.message,
    });
  }
};


// ==========================================
// 3. UPDATE ORDER STATUS
// ==========================================

export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status, rejectionReason } = req.body;

    const shopId = req.shop._id;

    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Order ID.",
      });
    }

    const allowedTransitions = {
      Pending: ["Preparing", "Rejected"],
      Preparing: ["Ready"],
      Ready: ["Completed"],
      Completed: [],
      Rejected: [],
    };

    const validStatuses = Object.keys(allowedTransitions);

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status.",
      });
    }

    const order = await Order.findOne({
      _id: orderId,
      shopId,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    const allowedNextStatuses = allowedTransitions[order.status];

    if (!allowedNextStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Cannot change order from ${order.status} to ${status}.`,
      });
    }

    if (status === "Rejected" && !rejectionReason?.trim()) {
      // Rejection reason is optional for this initial implementation.
      order.rejectionReason = "";
    } else if (status === "Rejected") {
      order.rejectionReason = rejectionReason.trim();
    }

    order.status = status;

    await order.save();

    res.status(200).json({
      success: true,
      message: `Order marked as ${status}.`,
      order,
    });

  } catch (error) {
    console.error("Update Order Status Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update order status.",
      error: error.message,
    });
  }
};


// ==========================================
// 4. GET ORDER STATISTICS
// ==========================================

export const getOrderStats = async (req, res) => {
  try {
    const shopId = req.shop._id;

    const stats = await Order.aggregate([
      {
        $match: {
          shopId: new mongoose.Types.ObjectId(shopId),
        },
      },
      {
        $group: {
          _id: null,

          totalOrders: {
            $sum: 1,
          },

          pendingOrders: {
            $sum: {
              $cond: [
                { $eq: ["$status", "Pending"] },
                1,
                0,
              ],
            },
          },

          preparingOrders: {
            $sum: {
              $cond: [
                { $eq: ["$status", "Preparing"] },
                1,
                0,
              ],
            },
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
        },
      },
    ]);

    res.status(200).json({
      success: true,

      stats: stats[0] || {
        totalOrders: 0,
        pendingOrders: 0,
        preparingOrders: 0,
        completedOrders: 0,
      },
    });

  } catch (error) {
    console.error("Get Order Stats Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch order statistics.",
      error: error.message,
    });
  }
};
