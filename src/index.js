import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import router from './routes/router.js';

dotenv.config();

const PORT = process.env.PORT || 3000;
const DB_URL = process.env.DB_URL || "";

const app = express();

app.use(express.json());
app.use(express.static('static'))
app.use(router);

async function runApp() {
    try {
        await mongoose.connect(DB_URL);
        app.listen(PORT, () => console.log(`Server started on port: ${PORT}`));
    } catch (e) {
        console.log(e);
    }
}

runApp();