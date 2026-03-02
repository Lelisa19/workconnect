import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    {
      _id: "1",
      title: "Frontend Developer",
      company: "Tech Corp",
      location: "Remote",
    },
  ]);
});

export default router;