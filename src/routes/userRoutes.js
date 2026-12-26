import express from "express";
import verifyToken from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

// only admin can access this route

router.get("/admin", verifyToken, authorizeRoles("admin"), (req, res) => {
  res.send("Welcome Admin!");
});

router.get("/manager", verifyToken, authorizeRoles("manager"), (req, res) => {
  res.send("Welcome Manager!");
});

router.get("/user", verifyToken, authorizeRoles("user"), (req, res) => {
  res.send("Welcome User!");
});

export default router;
