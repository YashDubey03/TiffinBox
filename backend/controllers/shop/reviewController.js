
import mongoose from "mongoose";
import Review from "../../models/Review.js";
import User from "../../models/User.js";

// ============================================
// HELPER: GET AUTHENTICATED SHOP ID
// ============================================

const getAuthenticatedShopId = (req) => {
  const shopId = req.shop?._id;

  if (!shopId || !mongoose.isValidObjectId(shopId)) {
    return null;
  }

  return shopId;
};

// ============================================
// GET ALL SHOP REVIEWS
// GET /api/shop/reviews
// ============================================

export const getShopReviews = async (req, res) => {
  try {
    const shopId = getAuthenticatedShopId(req);

    if (!shopId) {
      return res.status(400).json({
        success: false,
        message: "Valid Shop ID is required.",
      });
    }

    const {
      search = "",
      rating = "all",
      page = 1,
      limit = 10,
    } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const perPage = Math.min(50, Math.max(1, Number(limit) || 10));

    const filter = { shopId };

    // RATING FILTER
    if (rating !== "all" && rating !== "") {
      const ratingValue = Number(rating);

      if (
        !Number.isInteger(ratingValue) ||
        ratingValue < 1 ||
        ratingValue > 5
      ) {
        return res.status(400).json({
          success: false,
          message: "Rating must be between 1 and 5.",
        });
      }

      filter.rating = ratingValue;
    }

    // SEARCH CUSTOMER NAME OR REVIEW COMMENT
    const searchText = search.trim();

    if (searchText) {
      // Escape special regex characters
      const escapedSearch = searchText.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      const regex = new RegExp(escapedSearch, "i");

      const users = await User.find({
        name: regex,
      }).select("_id");

      const customerIds = users.map((user) => user._id);

      filter.$or = [
        { comment: regex },
        { customerId: { $in: customerIds } },
      ];
    }

    // TOTAL REVIEWS
    const totalReviews = await Review.countDocuments(filter);

    // FETCH REVIEWS
    const reviews = await Review.find(filter)
      .populate("customerId", "name profileImage")
      .populate("foodItemId", "name")
      .sort({ createdAt: -1 })
      .skip((currentPage - 1) * perPage)
      .limit(perPage)
      .lean();

    // FORMAT REVIEWS
    const formattedReviews = reviews.map((review) => {
      const customerName = review.customerId?.name || "Customer";

      return {
        id: review._id.toString(),
        customer: customerName,
        initials: customerName
          .split(/\s+/)
          .map((word) => word[0] || "")
          .join("")
          .substring(0, 2)
          .toUpperCase(),

        profileImage: review.customerId?.profileImage || "",

        rating: review.rating,
        date: review.createdAt,

        food: review.foodItemId?.name || "Order Review",

        comment: review.comment,

        helpful: review.helpfulCount || 0,

        reply: review.reply || "",
        repliedAt: review.repliedAt || null,
      };
    });

    return res.status(200).json({
      success: true,
      message: "Reviews fetched successfully.",

      // Frontend expects reviews
      reviews: formattedReviews,

      pagination: {
        total: totalReviews,
        totalReviews,
        currentPage,
        totalPages: Math.ceil(totalReviews / perPage),
        limit: perPage,
      },
    });
  } catch (error) {
    console.error("Get Shop Reviews Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch reviews.",
      error: error.message,
    });
  }
};

// ============================================
// GET SHOP REVIEW STATISTICS
// GET /api/shop/reviews/stats
// ============================================

export const getShopReviewStats = async (req, res) => {
  try {
    const shopId = getAuthenticatedShopId(req);

    if (!shopId) {
      return res.status(400).json({
        success: false,
        message: "Valid Shop ID is required.",
      });
    }

    const stats = await Review.aggregate([
      {
        $match: {
          shopId: new mongoose.Types.ObjectId(shopId),
        },
      },
      {
        $group: {
          _id: null,

          totalReviews: {
            $sum: 1,
          },

          averageRating: {
            $avg: "$rating",
          },

          pendingReplies: {
            $sum: {
              $cond: [
                {
                  $or: [
                    { $eq: ["$reply", ""] },
                    { $eq: ["$reply", null] },
                  ],
                },
                1,
                0,
              ],
            },
          },
        },
      },
    ]);

    // RATING BREAKDOWN
    const ratingBreakdown = await Review.aggregate([
      {
        $match: {
          shopId: new mongoose.Types.ObjectId(shopId),
        },
      },
      {
        $group: {
          _id: "$rating",
          count: {
            $sum: 1,
          },
        },
      },
    ]);

    const breakdown = [5, 4, 3, 2, 1].map((rating) => {
      const found = ratingBreakdown.find(
        (item) => item._id === rating
      );

      return {
        rating,
        count: found ? found.count : 0,
      };
    });

    const result = stats[0] || {
      totalReviews: 0,
      averageRating: 0,
      pendingReplies: 0,
    };

    return res.status(200).json({
      success: true,
      message: "Review statistics fetched successfully.",

      // Frontend expects stats
      stats: {
        totalReviews: result.totalReviews || 0,

        averageRating: Number(
          (result.averageRating || 0).toFixed(1)
        ),

        pendingReplies: result.pendingReplies || 0,

        ratingBreakdown: breakdown,
      },
    });
  } catch (error) {
    console.error("Get Shop Review Stats Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch review statistics.",
      error: error.message,
    });
  }
};

// ============================================
// REPLY TO CUSTOMER REVIEW
// PATCH /api/shop/reviews/:reviewId/reply
// ============================================

export const replyToReview = async (req, res) => {
  try {
    const shopId = getAuthenticatedShopId(req);

    if (!shopId) {
      return res.status(400).json({
        success: false,
        message: "Valid Shop ID is required.",
      });
    }

    const { reviewId } = req.params;
    const { reply } = req.body;

    // VALIDATE REVIEW ID
    if (!mongoose.isValidObjectId(reviewId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid review ID.",
      });
    }

    // VALIDATE REPLY
    if (typeof reply !== "string" || !reply.trim()) {
      return res.status(400).json({
        success: false,
        message: "Reply cannot be empty.",
      });
    }

    const trimmedReply = reply.trim();

    if (trimmedReply.length > 1000) {
      return res.status(400).json({
        success: false,
        message: "Reply cannot exceed 1000 characters.",
      });
    }

    // FIND REVIEW BELONGING TO LOGGED-IN SHOP
    const review = await Review.findOne({
      _id: reviewId,
      shopId,
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found.",
      });
    }

    // SAVE OR UPDATE REPLY
    review.reply = trimmedReply;
    review.repliedAt = new Date();

    await review.save();

    return res.status(200).json({
      success: true,
      message: "Reply saved successfully.",
      data: {
        reviewId: review._id,
        reply: review.reply,
        repliedAt: review.repliedAt,
      },
    });
  } catch (error) {
    console.error("Reply To Review Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to reply to review.",
      error: error.message,
    });
  }
};
