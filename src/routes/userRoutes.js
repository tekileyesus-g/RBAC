import express from "express";

const router = express.Router();

// only admin can access this route

router.get("/admin", (req, res) => {
  res.send("Welcome Admin!");
});

router.get("/manager", (req, res) => {
  res.send("Welcome Manager!");
});

router.get("/user", (req, res) => {
  res.send("Welcome User!");
});

export default router;
