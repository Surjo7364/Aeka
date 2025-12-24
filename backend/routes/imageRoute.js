const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const {
  uploadImage,
  getAllImages,
  getUserImages
} = require("../controllers/imageController");

router.get("/", getAllImages);
router.get("/:username", getUserImages);
router.post("/upload", auth, uploadImage);

module.exports = router;
