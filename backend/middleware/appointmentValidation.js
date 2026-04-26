export const validateAppointment = (req, res, next) => {
  const { name, email, phone, department, doctor, date, time, message } = req.body;

  // Log all incoming data to console
  console.log("📋 Appointment Data Received:");
  console.log({
    name,
    email,
    phone,
    department,
    doctor,
    date,
    time,
    message
  });

  // Validate required fields
  if (!name || !email || !phone || !department || !date || !time) {
    console.log("❌ Validation Failed: Missing required fields");
    return res.status(400).json({
      message: "All required fields must be filled",
      missing: {
        name: !name,
        email: !email,
        phone: !phone,
        department: !department,
        date: !date,
        time: !time
      }
    });
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    console.log(`❌ Validation Failed: Invalid email - ${email}`);
    return res.status(400).json({ message: "Invalid email format" });
  }

  // Validate phone format (10-15 digits)
  const phoneRegex = /^[0-9\-\+\s\(\)]{10,15}$/;
  if (!phoneRegex.test(phone)) {
    console.log(`❌ Validation Failed: Invalid phone - ${phone}`);
    return res.status(400).json({ message: "Invalid phone format (10-15 characters)" });
  }

  // Validate date is not in the past
  const appointmentDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  if (appointmentDate < today) {
    console.log(`❌ Validation Failed: Date in past - ${date}`);
    return res.status(400).json({ message: "Appointment date cannot be in the past" });
  }

  console.log("✅ All validations passed!");
  console.log("━".repeat(50));
  
  next();
};