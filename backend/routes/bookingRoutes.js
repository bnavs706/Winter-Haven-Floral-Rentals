
const express = require('express');
const router = express.Router();

const db = require('../database/db');

console.log("DATABASE MODULE:", require.resolve('../database/db'));

console.log("DATABASE FILE:", require('node:path').join(
    require('node:path').dirname(require.resolve('../database/db')),
    'bookings.db'
));

console.log(
    "BOOKING API DATABASE COLUMNS:",
    db.prepare("PRAGMA table_info(bookings)")
        .all()
        .map(column => column.name)
);

const { sendBookingEmail } =
    require('../services/bookingEmailService');


// =========================
// CREATE BOOKING REQUEST
// =========================

router.post('/', async (req, res) => {

    const {
        name,
        email,
        phone,
        eventType,
        eventDate,
        packageName,
        draping,
        lighting,
        palette,
        birthdayNumber,
        easelMessage
    } = req.body || {};


    // =========================
    // VALIDATE BOOKING
    // =========================

    if (
        typeof name !== 'string' || !name.trim() ||
        typeof email !== 'string' ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
        typeof eventType !== 'string' || !eventType.trim() ||
        typeof eventDate !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(eventDate) ||
        !Number.isFinite(Date.parse(eventDate + 'T00:00:00Z')) ||
        new Date(eventDate + 'T00:00:00Z')
            .toISOString().slice(0, 10) !== eventDate
    ) {

        return res.status(400).json({
            message: 'Please provide valid booking information.'
        });

    }


    // Validate birthday number

    if (
        birthdayNumber != null &&
        (
            typeof birthdayNumber !== 'string' ||
            !/^\d{0,3}$/.test(birthdayNumber)
        )
    ) {

        return res.status(400).json({
            message: 'Please provide a valid birthday number.'
        });

    }


    // Validate easel message

    if (
        easelMessage != null &&
        (
            typeof easelMessage !== 'string' ||
            easelMessage.length > 80
        )
    ) {

        return res.status(400).json({
            message: 'Invalid easel message.'
        });

    }


    // =========================
    // NORMALIZE CUSTOMER DATA
    // =========================

    const cleanName = name.trim();

    const cleanEmail = email.trim().toLowerCase();

    const cleanEventType = eventType.trim();

    const cleanPhone =
        typeof phone === 'string'
            ? phone.trim()
            : null;

    const cleanPackage =
        typeof packageName === 'string'
            ? packageName.trim()
            : null;

    const cleanDraping =
        typeof draping === 'string'
            ? draping.trim()
            : null;

    const cleanLighting =
        typeof lighting === 'string'
            ? lighting.trim()
            : null;


    // =========================
    // NORMALIZE PACKAGE DATA
    // =========================

    const cleanPalette =
        typeof palette === 'string'
            ? palette.trim()
            : null;

    const cleanBirthdayNumber =
        typeof birthdayNumber === 'string'
            ? birthdayNumber.trim() || null
            : null;

    const cleanEaselMessage =
        typeof easelMessage === 'string'
            ? easelMessage.trim() || null
            : null;


    try {

        // =========================
        // SAVE BOOKING INTO SQLITE
        // =========================

        const statement = db.prepare(`
            INSERT INTO bookings (
                name,
                email,
                phone,
                event_type,
                event_date,
                package_name,
                draping,
                lighting,
                palette,
                birthday_number,
                easel_message
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);

        const result = statement.run(
            cleanName,
            cleanEmail,
            cleanPhone,
            cleanEventType,
            eventDate,
            cleanPackage,
            cleanDraping,
            cleanLighting,
            cleanPalette,
            cleanBirthdayNumber,
            cleanEaselMessage
        );

        const bookingId = Number(result.lastInsertRowid);


        // =========================
        // SEND BOOKING EMAIL
        // =========================

        let emailSent = false;

        try {

            await sendBookingEmail({
                id: bookingId,
                name: cleanName,
                email: cleanEmail,
                eventType: cleanEventType,
                eventDate: eventDate,
                packageName: cleanPackage,
                draping: cleanDraping,
                lighting: cleanLighting,
                palette: cleanPalette,
                birthdayNumber: cleanBirthdayNumber,
                easelMessage: cleanEaselMessage
            });

            emailSent = true;

        } catch (emailError) {

            console.error(
                'Booking confirmation email failed:',
                emailError
            );

        }


        // =========================
        // BOOKING SUCCESS
        // =========================

        return res.status(201).json({
            message: 'Booking request saved successfully!',
            bookingId: bookingId,
            status: 'pending',
            emailSent: emailSent
        });


    } catch (error) {

        // =========================
        // PREVENT DUPLICATE BOOKINGS
        // =========================

        if (
            error.code === 'ERR_SQLITE_ERROR' &&
            /UNIQUE constraint failed/i.test(error.message)
        ) {

            return res.status(409).json({
                message: 'You already have a booking request for this date. Please wait for a response before requesting another booking.'
            });

        }


        // =========================
        // HANDLE DATABASE ERRORS
        // =========================

        console.error(
            'Booking database error:',
            error
        );

        return res.status(500).json({
            message: 'Unable to save booking request. Please try again later.'
        });

    }

});

module.exports = router;
