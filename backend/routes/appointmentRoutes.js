const express = require("express");
const Appointment = require("../models/Appointment");
const router = express.Router();

router.post("/", async (req, res) => {
  const appointment = new Appointment(req.body);
  await appointment.save();
  res.json({ message: "Appointment booked" });
});

router.get("/", async (req, res) => {
  const appointments = await Appointment.find().populate("doctorId");
  res.json(appointments);
});

module.exports = router;
