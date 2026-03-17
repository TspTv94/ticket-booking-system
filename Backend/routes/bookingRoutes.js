const express = require("express");
const router = express.Router();

const bookingController = require("../controllers/bookingController");

router.post("/book",bookingController.bookTicket);
router.get("/all",bookingController.getBookings);

module.exports = router;