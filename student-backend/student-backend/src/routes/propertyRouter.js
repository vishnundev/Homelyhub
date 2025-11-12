// src/routes/propertyRouter.js

import express from "express";
import {
  getProperties,
  getProperty,
  createProperty,
  updateProperty,
} from "../controllers/propertyController.js";
import { protect } from "../controllers/authController.js";
// CORRECTED IMPORT: Get the upload middleware from the correct file
import { uploadPropertyImages } from "../utils/ImagekitIO.js"; 

const router = express.Router();

// Public routes
router.get("/", getProperties);
router.get("/:id", getProperty);

// Protected routes (require user to be logged in)
router.use(protect);

// Use the upload middleware before the create and update controllers
router.post("/new", uploadPropertyImages, createProperty);
router.patch("/:id", uploadPropertyImages, updateProperty); // This line is now fixed

export default router;