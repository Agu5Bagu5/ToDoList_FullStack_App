import express from "express";
import model from "../model/model.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const aktivitas = await model.find().sort({ status: 1 });
    res.json(aktivitas);
  } catch {
    (err) => res.json({ status: false, contain: err });
  }
});

router.put("/switch/status", async (req, res) => {
  try {
    const aktivitas = req.body.aktivitas;
    const status = req.body.status;

    await model.updateOne({ aktivitas }, { status });
    res.json({
      status: true,
      contain: { aktivitas, status: { Bf: !status, Af: status } },
    });
  } catch {
    (err) => res.json({ status: false, contain: err });
  }
});

router.post(
  "/add",
  async (req, res, next) => {
    const allData = await model.find();
    const inData = req.body;

    const duplicate = allData.filter(
      (v) => v.aktivitas.toLowerCase() === inData.aktivitas.toLowerCase()
    );
    if (duplicate.length) {
      res.json({ status: false, duplicate: true, contain: duplicate });
      return;
    }
    next();
  },
  async (req, res) => {
    try {
      const newData = new model(req.body);
      const result = await newData.save();
      res.json({ status: true, contain: result.aktivitas });
    } catch {
      (err) => res.json({ status: false, contain: err });
    }
  }
);

router.delete("/del", async (req, res) => {
  const aktivitas = req.body.targets;

  let deleteOps = [];

  aktivitas.forEach((e) => {
    deleteOps.push({ deleteOne: { filter: { aktivitas: e } } });
  });
  try {
    await model.bulkWrite(deleteOps);
    res.json({ status: true, contain: { aktivitas, deleted: true } });
  } catch {
    (err) => res.json({ status: false, contain: err });
  }
});

export default router;
