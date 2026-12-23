import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors'
import { connectToDb } from './config/db.js';
import riderRoutes from './Routes/admin.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/v1', riderRoutes)

app.listen(process.env.PORT||5006, async () => {
    await connectToDb()
    console.log('admin service running on port:',process.env.PORT||5006);
})