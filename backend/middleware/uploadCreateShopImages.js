
import multer from "multer";

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error("Only JPG, PNG and WEBP images are allowed"),
      false
    );
  }
};

const uploadCreateShopImages = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 3,
  },
}).fields([
  { name: "licenceImage", maxCount: 1 },
  { name: "kitchenImage", maxCount: 1 },
  { name: "addressProofImage", maxCount: 1 },
]);

export default uploadCreateShopImages;
