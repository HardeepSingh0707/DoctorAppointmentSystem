import Appointment from "../models/appointment.js";


export const createAppointment = async (req, res) => {
  try {
    const { name, email, phone, department, doctor, date, time, message } = req.body;

    console.log("💾 Creating Appointment in Database:");
    console.log({
      name,
      email,
      phone,
      department,
      doctor: doctor || "Not specified",
      date,
      time,
      message: message || "No message",
      createdAt: new Date()
    });

    const appointment = await Appointment.create({
      name,
      email,
      phone,
      department,
      doctor,
      date,
      time,
      message
    });

    console.log("✅ Appointment Saved Successfully!");
    console.log("Database Response:", appointment);
    console.log("━".repeat(50));

    res.status(201).json({
      message: "Appointment booked successfully",
      appointment
    });

  } catch (error) {
    console.error("❌ Error Creating Appointment:", error);
    res.status(500).json({ error: error.message });
  }
};


export const getAppointments = async (req, res) => {
  try {
    const data = await Appointment.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const getSingleAppointment = async (req, res) => {
  try {
    const data = await Appointment.findById(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const updateAppointment = async (req, res) => {
  try {
    const updated = await Appointment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      message: "Appointment updated",
      updated
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const deleteAppointment = async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id);

    res.json({ message: "Appointment deleted" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};  