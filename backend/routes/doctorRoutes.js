const express = require("express");
const Doctor = require("../models/Doctor");
const router = express.Router();

// ----------------------------------
// GET ALL DOCTORS
// ----------------------------------
router.get("/", async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch doctors" });
  }
});

// ----------------------------------
// ADD NEW DOCTOR
// ----------------------------------
router.post("/", async (req, res) => {
  try {
    const doctor = new Doctor(req.body);
    await doctor.save();
    res.json({ message: "Doctor added" });
  } catch (error) {
    res.status(500).json({ error: "Failed to add doctor" });
  }
});

// ----------------------------------
// SEED DUMMY DOCTORS
// ----------------------------------
router.get("/seed", async (req, res) => {
  try {
    await Doctor.deleteMany(); // optional: clear old data

    await Doctor.insertMany([
      {
        name: "Dr. Anil Sharma",
        specialization: "Cardiologist",
        fee: 800
      },
      {
        name: "Dr. Priya Mehta",
        specialization: "Dermatologist",
        fee: 600
      },
      {
        name: "Dr. Vivek Patel",
        specialization: "Orthopedic",
        fee: 700
      },
      {
        name: "Dr. Nisha Kulkarni",
        specialization: "Pediatrician",
        fee: 500
      }
    ]);

    res.json({ message: "Dummy doctors inserted successfully!" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to seed doctors" });
  }
});

module.exports = router;
