const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
const path = require('path')

const app = express();
const port = 4000;

// Database configuration
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'BLUNET',
    password: 'Praveen@77',
    port: 5432,
});

app.use(cors({
    origin: 'http://localhost:4000'
}));
app.use(express.json());

app.use(express.static(path.join(__dirname, '/')));


app.get('/api/getManfType', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM const_MT');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.get('/api/getToolType',async(req,res)=>{
    try {
        const result = await pool.query('SELECT * FROM const_tool');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.get('/api/getToolGraph', async (req, res) => {
    const { maintenanceId, toolCategoryId } = req.query;
    try {
        // Query your database with the received IDs
        const result = await pool.query('SELECT * FROM mm_tooldetail WHERE mid = $1 AND tid = $2', [maintenanceId, toolCategoryId]);
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});


// Endpoint to fetch data
// app.get('/api/tool-data', async (req, res) => {
//     try {
//         const result = await pool.query('SELECT * FROM const_MT');
//         res.json(result.rows);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: 'Internal Server Error' });
//     }
// });

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
