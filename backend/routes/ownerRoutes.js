const express = require("express");
const router = express.Router();

const db = require("../database/db");


// =========================
// OWNER PASSWORD PROTECTION
// =========================

router.use((req, res, next) => {

    const password = req.headers["x-owner-password"];

    if (
        !process.env.OWNER_PASSWORD ||
        password !== process.env.OWNER_PASSWORD
    ) {

        return res.status(401).json({
            message: "Unauthorized access."
        });

    }

    next();

});


// =========================
// GET ALL BOOKINGS
// =========================

router.get("/bookings", (req, res) => {

    try {

        const bookings = db.prepare(`
            SELECT *
            FROM bookings
            ORDER BY created_at DESC
        `).all();

        res.json(bookings);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Unable to retrieve bookings."
        });

    }

});


// =========================
// ACCEPT OR DENY BOOKING
// =========================

router.patch("/bookings/:id/status", (req, res) => {

    const bookingId = Number(req.params.id);

    const { status } = req.body || {};

    if (!Number.isSafeInteger(bookingId) || bookingId <= 0) {

        return res.status(400).json({
            message: "Invalid booking ID."
        });

    }

    if (status !== "confirmed" && status !== "rejected") {

        return res.status(400).json({
            message: "Invalid booking status."
        });

    }

    try {

        const result = db.prepare(`
            UPDATE bookings
            SET status = ?
            WHERE id = ?
            AND status = 'pending'
        `).run(status, bookingId);

        if (result.changes === 0) {

            return res.status(409).json({
                message: "Booking not found or already processed."
            });

        }

        res.json({
            message: `Booking ${status} successfully.`,
            bookingId: bookingId,
            status: status
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Unable to update booking."
        });

    }

});

module.exports = router;