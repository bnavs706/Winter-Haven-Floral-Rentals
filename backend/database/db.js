
const { DatabaseSync } = require('node:sqlite');
const path = require('node:path');

// =========================
// CONNECT TO SQLITE DATABASE
// =========================

const db = new DatabaseSync(
    path.join(__dirname, 'bookings.db')
);

// =========================
// CREATE BOOKINGS TABLE
// =========================

db.exec(`
    CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT,
        event_type TEXT NOT NULL,
        event_date TEXT NOT NULL,
        package_name TEXT,
        status TEXT NOT NULL DEFAULT 'pending',
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
`);

// =========================
// PREVENT DUPLICATE BOOKINGS
// =========================

db.exec(`
    CREATE UNIQUE INDEX IF NOT EXISTS unique_active_booking
    ON bookings(LOWER(TRIM(email)), event_date)
    WHERE status IN ('pending', 'confirmed');
`);

// =========================
// ADD CUSTOMIZATION COLUMNS
// =========================

const columns = db.prepare(
    "PRAGMA table_info(bookings)"
).all();

const columnNames = columns.map(column => column.name);

const customizationColumns = [
    "draping",
    "lighting",
    "palette",
    "birthday_number",
    "easel_message"
];

customizationColumns.forEach(function (column) {

    if (!columnNames.includes(column)) {

        db.exec(`
            ALTER TABLE bookings
            ADD COLUMN ${column} TEXT;
        `);

        console.log(
            `Added ${column} column to bookings table.`
        );

    }

});

// =========================
// EXPORT DATABASE CONNECTION
// =========================

module.exports = db;
