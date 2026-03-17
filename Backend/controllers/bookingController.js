// bookingController.js
const db = require("../config/db"); // Make sure this path is correct

// Book a ticket
exports.bookTicket = (req, res) => {
  const { user_id, bus_id, seat_number } = req.body;

  // Validate input
  if (!user_id || !bus_id || !seat_number) {
    return res.status(400).send("All fields are required");
  }

  // Insert booking into DB
  db.query(
    "INSERT INTO bookings(user_id, bus_id, seat_number) VALUES (?,?,?)",
    [user_id, bus_id, seat_number],
    (err, result) => {
      if (err) {
        console.log("DB Error:", err); // This will help debug
        return res.status(500).send("Booking failed");
      }
      res.send("Ticket booked successfully"); // Send success if no error
    }
  );
};

// Get all bookings
exports.getBookings = (req, res) => {
  db.query("SELECT * FROM bookings", (err, result) => {
    if (err) {
      console.log("DB Error:", err);
      return res.status(500).send("Failed to fetch bookings");
    }
    res.json(result);
  });
};