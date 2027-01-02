
import mongoose from "mongoose";
import Subscription from "../../models/Subscription.js";
import SubscriptionMeal from "../../models/SubscriptionMeal.js";

// ======================================================
// GET ALL SHOP SUBSCRIPTIONS
// ======================================================

export const getShopSubscriptions = async (req, res) => {
  try {
    const shopId = req.shop._id;

    const {
      search = "",
      status,
      page = 1,
      limit = 20,
    } = req.query;

    const filter = { shopId };

    if (status && status !== "All") {
      filter.status = status;
    }

    const skip = (Number(page) - 1) * Number(limit);

    const subscriptions = await Subscription.find(filter)
      .populate("customerId", "name email phone")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean();

    const query = search.trim().toLowerCase();

    const filtered = query
      ? subscriptions.filter((item) =>
          [
            item.subscriptionId,
            item.customerId?.name,
            item.customerId?.phone,
          ]
            .filter(Boolean)
            .some((value) =>
              String(value).toLowerCase().includes(query)
            )
        )
      : subscriptions;

    const [total, active, paused, expired, cancelled] =
      await Promise.all([
        Subscription.countDocuments({ shopId }),
        Subscription.countDocuments({
          shopId,
          status: "Active",
        }),
        Subscription.countDocuments({
          shopId,
          status: "Paused",
        }),
        Subscription.countDocuments({
          shopId,
          status: "Expired",
        }),
        Subscription.countDocuments({
          shopId,
          status: "Cancelled",
        }),
      ]);

    res.status(200).json({
      success: true,
      statistics: {
        total,
        active,
        paused,
        expired,
        cancelled,
      },
      subscriptions: filtered,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// GET SINGLE SUBSCRIPTION DETAILS
// ======================================================

export const getSubscriptionDetails = async (req, res) => {
  try {
    const { subscriptionId } = req.params;

    const subscription = await Subscription.findOne({
      _id: subscriptionId,
      shopId: req.shop._id,
    }).populate(
      "customerId",
      "name email phone address"
    );

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription not found.",
      });
    }

    const meals = await SubscriptionMeal.find({
      subscriptionId: subscription._id,
    }).sort({ date: 1, mealType: 1 });

    const skippedMeals = meals.filter(
      (meal) => meal.customerChoice === "skipped"
    ).length;

    const pendingMeals = meals.filter(
      (meal) =>
        meal.customerChoice === "scheduled" &&
        meal.deliveryStatus === "pending"
    ).length;

    const deliveredMeals = meals.filter(
      (meal) => meal.deliveryStatus === "delivered"
    ).length;

    res.status(200).json({
      success: true,
      subscription,
      meals,
      statistics: {
        totalMeals: subscription.totalMeals,
        deliveredMeals,
        remainingMeals: subscription.remainingMeals,
        pendingMeals,
        skippedMeals,
        totalRelaxationSlots:
          subscription.totalRelaxationSlots,
        usedRelaxationSlots:
          subscription.usedRelaxationSlots,
        remainingRelaxationSlots:
          subscription.totalRelaxationSlots -
          subscription.usedRelaxationSlots,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// GET SUBSCRIPTION MEAL CALENDAR
// ======================================================

export const getSubscriptionMeals = async (req, res) => {
  try {
    const { subscriptionId } = req.params;
    const { month } = req.query;

    if (!mongoose.Types.ObjectId.isValid(subscriptionId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid subscription ID.",
      });
    }

    const subscription = await Subscription.findOne({
      _id: subscriptionId,
      shopId: req.shop._id,
    });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription not found.",
      });
    }

    const filter = {
      subscriptionId,
      shopId: req.shop._id,
    };

    if (month && /^\d{4}-\d{2}$/.test(month)) {
      filter.date = {
        $gte: `${month}-01`,
        $lte: `${month}-31`,
      };
    }

    const meals = await SubscriptionMeal.find(filter)
      .sort({ date: 1, mealType: 1 });

    res.status(200).json({
      success: true,
      meals,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// SHOP OWNER: MARK MEAL DELIVERED OR FAILED
// ======================================================

export const updateMealDelivery = async (req, res) => {
  try {
    const { mealId } = req.params;

    const {
      deliveryStatus,
      failureReason = "",
      ownerNote = "",
    } = req.body;

    if (
      !["delivered", "failed"].includes(deliveryStatus)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid delivery status.",
      });
    }

    const meal = await SubscriptionMeal.findOne({
      _id: mealId,
      shopId: req.shop._id,
    });

    if (!meal) {
      return res.status(404).json({
        success: false,
        message: "Meal record not found.",
      });
    }

    if (meal.customerChoice === "skipped") {
      return res.status(400).json({
        success: false,
        message: "This meal was skipped by the customer.",
      });
    }

    const subscription = await Subscription.findOne({
      _id: meal.subscriptionId,
      shopId: req.shop._id,
    });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription not found.",
      });
    }

    if (subscription.status !== "Active") {
      return res.status(400).json({
        success: false,
        message: "Subscription is not active.",
      });
    }

    const wasDelivered = meal.deliveryStatus === "delivered";
    const willBeDelivered = deliveryStatus === "delivered";

    if (wasDelivered !== willBeDelivered) {
      const increment = willBeDelivered ? 1 : -1;

      if (
        increment === 1 &&
        subscription.remainingMeals <= 0
      ) {
        return res.status(400).json({
          success: false,
          message: "No remaining meal credits.",
        });
      }

      subscription.deliveredMeals += increment;
      subscription.remainingMeals -= increment;
    }

    meal.deliveryStatus = deliveryStatus;
    meal.deliveredAt =
      deliveryStatus === "delivered" ? new Date() : null;

    meal.failureReason =
      deliveryStatus === "failed" ? failureReason : null;

    meal.ownerNote = ownerNote;

    await Promise.all([
      meal.save(),
      subscription.save(),
    ]);

    res.status(200).json({
      success: true,
      message: `Meal marked as ${deliveryStatus}.`,
      meal,
      remainingMeals: subscription.remainingMeals,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// PAUSE SUBSCRIPTION
// ======================================================

export const pauseSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      _id: req.params.subscriptionId,
      shopId: req.shop._id,
    });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription not found.",
      });
    }

    if (subscription.status !== "Active") {
      return res.status(400).json({
        success: false,
        message: "Only active subscriptions can be paused.",
      });
    }

    subscription.status = "Paused";
    subscription.pausedAt = new Date();

    await subscription.save();

    res.status(200).json({
      success: true,
      message: "Subscription paused successfully.",
      subscription,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// RESUME SUBSCRIPTION
// ======================================================

export const resumeSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      _id: req.params.subscriptionId,
      shopId: req.shop._id,
    });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription not found.",
      });
    }

    if (subscription.status !== "Paused") {
      return res.status(400).json({
        success: false,
        message: "Only paused subscriptions can be resumed.",
      });
    }

    subscription.status = "Active";
    subscription.pausedAt = null;

    await subscription.save();

    res.status(200).json({
      success: true,
      message: "Subscription resumed successfully.",
      subscription,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// CANCEL SUBSCRIPTION
// ======================================================

export const cancelSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      _id: req.params.subscriptionId,
      shopId: req.shop._id,
    });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription not found.",
      });
    }

    if (!["Active", "Paused"].includes(subscription.status)) {
      return res.status(400).json({
        success: false,
        message: "Subscription cannot be cancelled.",
      });
    }

    subscription.status = "Cancelled";
    subscription.cancelledAt = new Date();

    await subscription.save();

    res.status(200).json({
      success: true,
      message: "Subscription cancelled successfully.",
      subscription,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
