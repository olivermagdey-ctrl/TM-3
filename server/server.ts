import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

// --- Mock Seeding Route (For Testing) ---
app.post('/api/seed', async (req, res) => {
    try {
        const adminRole = await prisma.role.upsert({
            where: { name: 'ADMIN' },
            update: {},
            create: { name: 'ADMIN' }
        });

        const employeeRole = await prisma.role.upsert({
            where: { name: 'EMPLOYEE' },
            update: {},
            create: { name: 'EMPLOYEE' }
        });

        const adminUser = await prisma.user.upsert({
            where: { employeeId: 'admin123' },
            update: {},
            create: {
                employeeId: 'admin123',
                name: 'Super Admin',
                passwordHash: 'dummyhash',
                roleId: adminRole.id
            }
        });

        const roomA = await prisma.room.create({
            data: { name: 'Hall A', type: 'LECTURE', isActive: true }
        });

        res.json({ message: 'Seeded successfully', adminUser });
    } catch (error) {
        res.status(500).json({ error: 'Seed failed' });
    }
});

// --- Auth Routes ---
app.post('/api/login', async (req, res) => {
    const { employeeId, password } = req.body;

    if (!employeeId || !password) {
        return res.status(400).json({ error: 'Employee ID and password required.' });
    }

    const user = await prisma.user.findUnique({
        where: { employeeId },
        include: { role: true }
    });

    if (!user) {
        return res.status(401).json({ error: 'Invalid credentials.' });
    }

    // NOTE: Simple mock login skipping password hash validation for now
    res.json({
        id: user.id,
        employeeId: user.employeeId,
        name: user.name,
        role: user.role.name,
        overrideViewAvail: user.overrideViewAvail
    });
});

// --- Booking Routes ---

// 1. Get Available Rooms
app.get('/api/rooms/availability', async (req, res) => {
    const { date, startTime, type } = req.query;
    try {
        const rooms = await prisma.room.findMany({
            where: {
                isActive: true,
                ...(type ? { type: String(type) } : {}),
            }
        });
        res.json(rooms);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch rooms' });
    }
});

// 2. Submit Booking Request
app.post('/api/bookings', async (req, res) => {
    const {
        roomId, requesterId, date, startTime, endTime,
        bookingType, purpose, eventManagerName
    } = req.body;

    try {
        const user = await prisma.user.findUnique({ where: { id: requesterId }, include: { role: true } });
        if (!user) return res.status(404).json({ error: 'User not found' });

        const targetDate = new Date(date);
        const hoursDiff = (targetDate.getTime() - Date.now()) / (1000 * 60 * 60);

        // Rule A: Strict Time Constraints
        if (user.role.name === 'SECRETARY' && hoursDiff < 48) {
            return res.status(403).json({ error: 'Secretaries must book 48 hours in advance.' });
        }
        if (user.role.name === 'EMPLOYEE' && hoursDiff < 24) {
            return res.status(403).json({ error: 'Employees must book 24 hours in advance.' });
        }

        // Rule B: Conflict Prevention
        const existingBooking = await prisma.booking.findFirst({
            where: {
                roomId,
                date: targetDate,
                startTime,
                status: 'APPROVED'
            }
        });

        if (existingBooking) {
            return res.status(409).json({ error: 'Room is already booked at this time.' });
        }

        let initialStatus = 'PENDING';
        if (bookingType === 'MULTI_PURPOSE_EVENT' && user.role.name !== 'BRANCH_MANAGER') {
            initialStatus = 'PENDING_BRANCH_MANAGER';
        } else if (bookingType === 'EXCEPTIONAL') {
            initialStatus = 'PENDING_ADMIN';
        }

        const booking = await prisma.booking.create({
            data: {
                roomId,
                requestedById: user.id,
                status: initialStatus,
                bookingType,
                date: targetDate,
                startTime,
                endTime,
                purpose,
                eventManagerName
            }
        });

        res.json(booking);
    } catch (error) {
        res.status(500).json({ error: 'Booking failed.' });
    }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});
