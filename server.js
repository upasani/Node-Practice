import dotenv from 'dotenv'
dotenv.config();

import express from 'express';
import authRoutes from './routes/auth.routes.js'
import { ConnectDb } from './config/db.js';
const app = express();

app.use(express.json())


app.use('/api/auth', authRoutes)

app.get('/', (req, res) => {
    res.status(200).send({ message: "greeting new backend" })
})

app.listen(process.env.PORT, () => {
    ConnectDb()
    console.log("listening on port", process.env.PORT)
})