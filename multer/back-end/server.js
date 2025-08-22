import express from "express";
import multer from "multer";

const app = express();

// Multer storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // save to uploads folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname); // unique file name
  },
});

const upload = multer({ storage });

// Single image upload route
app.post("/upload", upload.single("image"), (req, res) => {
  res.json({
    message: "Image uploaded ✅",
    file: req.file, // uploaded file info
  });
});

// Multiple image upload route
app.post("/uploads", upload.array("images", 5), (req, res) => {
  res.json({
    message: "Multiple images uploaded ✅",
    files: req.files,
  });
});

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
