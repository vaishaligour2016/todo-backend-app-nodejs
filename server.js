import express from 'express';
import cors from 'cors';
import todoRoutes from './routes/todo.routes.js';
import { connectdb } from './config/db.js';
import dotenv from 'dotenv';

dotenv.config();
const app = express();

const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());

app.use('/api/todos', todoRoutes);

connectdb()
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});