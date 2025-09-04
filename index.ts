import * as dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import userRoutes from './routes/UserRoutes';
import ChatRoutes from './routes/ChatRoutes';
import chatStreamRoutes from './routes/ChatStreamRoutes'
import User from './models/User';
import bcrypt from 'bcrypt';
import { authenticateJWT } from './middlewares/auth'
import https from 'https';
import fs from 'fs';



const connectDB = require('./db');
dotenv.config();
const app = express();
// Middlewares
app.use(cors({
  origin: "http://localhost:3000", // הכתובת של הפרונט שלך
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));

app.use(express.json()); app.use('/api', userRoutes);
app.use(authenticateJWT)
// Routes
app.use("/chat", ChatRoutes);
app.use("/stream", chatStreamRoutes);

const options = {
  key: fs.readFileSync('./certs/server.key'),
  cert: fs.readFileSync('./certs/server.crt'),
};

connectDB().then(() => {
  const PORT = process.env.PORT || 5000;
  https.createServer(options, app).listen(PORT, () => {
    console.log(`🚀 HTTPS Server running on https://localhost:${PORT}`);
  });
});



// סקריפט ליצירת לקוח 
async function main() {
  const newUser = new User({
    username: 'rachel',
    email: 'rachel@example.com',
    password: '123456'
  });
  await newUser.save();
}
main()

