import {Router} from 'express';
import { loginUser } from '../controllers/UserController';

const router = Router();

// Route לבדיקה אם היוזר קיים
router.post('/login', loginUser);

// router.post("/login", (req, res) => {
//   const { username, password } = req.body;
//   res.json({ message: `Hello ${username}` });
// });

export default router;
