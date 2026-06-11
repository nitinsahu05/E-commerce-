const multer = require("multer");
const path = require("path");

// Configure storage for local file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

async function imageUploadUtil(file) {
  // Return local file path instead of cloudinary URL
  return {
    secure_url: `/uploads/${file.filename}`,
    public_id: file.filename,
  };
}

const upload = multer({ storage });

module.exports = { upload, imageUploadUtil };
