const Image = require("../models/Image");

/**
 * @desc   Upload image
 * @route  POST /api/images/upload
 */
exports.uploadImage = async (req, res) => {
  try {
    const { url } = req.body; // image URL (Cloudinary / base64)
    const username = req.user.username;

    const image = await Image.create({
      url,
      user: username
    });

    res.status(201).json(image);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * @desc   Get all images (Landing Page)
 * @route  GET /api/images
 */
exports.getAllImages = async (req, res) => {
  try {
    const images = await Image.find().sort({ createdAt: -1 });
    res.json(images);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * @desc   Get images by username (Public Profile)
 * @route  GET /api/images/:username
 */
exports.getUserImages = async (req, res) => {
  try {
    const images = await Image.find({ user: req.params.username });
    res.json(images);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
