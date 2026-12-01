
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('./db');
require('dotenv').config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const uploadDirectory = path.join(__dirname, 'uploads');

if (!fs.existsSync(uploadDirectory)) {
    fs.mkdirSync(uploadDirectory, { recursive: true });
}

app.use('/uploads', express.static(uploadDirectory));

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDirectory);
    },
    filename: (req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase();
        cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${extension}`);
    }
});

const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed'));
        }
    },
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

app.get('/', (req, res) => {
    res.send('Hotel Management Backend is Running!');
});

app.post('/api/hotels', upload.single('image'), async (req, res) => {
    try {
        const { title, description, latitude, longitude, price } = req.body;

        if (
            !title?.trim() ||
            !description?.trim() ||
            latitude === undefined || latitude === '' ||
            longitude === undefined || longitude === '' ||
            price === undefined || price === ''
        ) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        const lat = Number(latitude);
        const lng = Number(longitude);
        const hotelPrice = Number(price);

        if (
            !Number.isFinite(lat) || lat < -90 || lat > 90 ||
            !Number.isFinite(lng) || lng < -180 || lng > 180 ||
            !Number.isFinite(hotelPrice) || hotelPrice < 0
        ) {
            return res.status(400).json({
                message: 'Invalid latitude, longitude or price'
            });
        }

        const image = req.file ? req.file.filename : null;

        const result = await db.query(
            `INSERT INTO hotels
            (title, description, latitude, longitude, price, image)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *`,
            [title.trim(), description.trim(), lat, lng, hotelPrice, image]
        );

        res.status(201).json({
            message: 'Hotel added successfully',
            hotel: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Error adding hotel'
        });
    }
});

app.get('/api/hotels', async (req, res) => {
    try {
        const {
            title = '',
            minPrice,
            maxPrice,
            limit = 2,
            offset = 0
        } = req.query;

        const pageLimit = Number(limit);
        const pageOffset = Number(offset);

        if (
            !Number.isInteger(pageLimit) ||
            pageLimit < 1 ||
            pageLimit > 100 ||
            !Number.isInteger(pageOffset) ||
            pageOffset < 0
        ) {
            return res.status(400).json({
                message: 'Invalid limit or offset'
            });
        }

        const conditions = [];
        const values = [];

        if (title.trim()) {
            values.push(`%${title.trim()}%`);
            conditions.push(`title ILIKE $${values.length}`);
        }

        if (minPrice !== undefined && minPrice !== '') {
            const min = Number(minPrice);

            if (!Number.isFinite(min) || min < 0) {
                return res.status(400).json({
                    message: 'Invalid minimum price'
                });
            }

            values.push(min);
            conditions.push(`price >= $${values.length}`);
        }

        if (maxPrice !== undefined && maxPrice !== '') {
            const max = Number(maxPrice);

            if (!Number.isFinite(max) || max < 0) {
                return res.status(400).json({
                    message: 'Invalid maximum price'
                });
            }

            values.push(max);
            conditions.push(`price <= $${values.length}`);
        }

        if (
            minPrice !== undefined && minPrice !== '' &&
            maxPrice !== undefined && maxPrice !== '' &&
            Number(minPrice) > Number(maxPrice)
        ) {
            return res.status(400).json({
                message: 'Minimum price cannot exceed maximum price'
            });
        }

        const whereClause = conditions.length
            ? `WHERE ${conditions.join(' AND ')}`
            : '';

        const countResult = await db.query(
            `SELECT COUNT(*) FROM hotels ${whereClause}`,
            values
        );

        const total = Number(countResult.rows[0].count);

        const queryValues = [...values, pageLimit, pageOffset];

        const result = await db.query(
            `SELECT * FROM hotels
             ${whereClause}
             ORDER BY id DESC
             LIMIT $${queryValues.length - 1}
             OFFSET $${queryValues.length}`,
            queryValues
        );

        res.json({
            hotels: result.rows,
            total,
            limit: pageLimit,
            offset: pageOffset
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Error fetching hotels'
        });
    }
});

app.put('/api/hotels/:id', upload.single('image'), async (req, res) => {
    try {
        const { title, description, latitude, longitude, price } = req.body;
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({
                message: 'Invalid hotel ID'
            });
        }

        if (
            !title?.trim() ||
            !description?.trim() ||
            latitude === undefined || latitude === '' ||
            longitude === undefined || longitude === '' ||
            price === undefined || price === ''
        ) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        const lat = Number(latitude);
        const lng = Number(longitude);
        const hotelPrice = Number(price);

        if (
            !Number.isFinite(lat) || lat < -90 || lat > 90 ||
            !Number.isFinite(lng) || lng < -180 || lng > 180 ||
            !Number.isFinite(hotelPrice) || hotelPrice < 0
        ) {
            return res.status(400).json({
                message: 'Invalid latitude, longitude or price'
            });
        }

        const image = req.file ? req.file.filename : null;

        const result = await db.query(
            `UPDATE hotels
             SET title = $1,
                 description = $2,
                 latitude = $3,
                 longitude = $4,
                 price = $5,
                 image = COALESCE($6, image)
             WHERE id = $7
             RETURNING *`,
            [title.trim(), description.trim(), lat, lng, hotelPrice, image, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Hotel not found'
            });
        }

        res.json({
            message: 'Hotel updated successfully',
            hotel: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Error updating hotel'
        });
    }
});

app.delete('/api/hotels/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id < 1) {
            return res.status(400).json({
                message: 'Invalid hotel ID'
            });
        }

        const result = await db.query(
            'DELETE FROM hotels WHERE id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Hotel not found'
            });
        }

        const image = result.rows[0].image;

        if (image) {
            const imagePath = path.join(uploadDirectory, path.basename(image));

            fs.unlink(imagePath, (error) => {
                if (error && error.code !== 'ENOENT') {
                    console.error(error);
                }
            });
        }

        res.json({
            message: 'Hotel deleted successfully'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Error deleting hotel'
        });
    }
});

app.use((error, req, res, next) => {
    console.error(error);

    if (res.headersSent) {
        return next(error);
    }

    res.status(400).json({
        message: error.message || 'Something went wrong'
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
