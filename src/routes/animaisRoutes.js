import express from "express";
import {
  getAllanimais,
  getAnimaisById,
} from "../controllers/animaisController.js";

const router = express.Router();

router.get("/", getAllanimais);
router.get("/:id", getAnimaisById);

export default router;
