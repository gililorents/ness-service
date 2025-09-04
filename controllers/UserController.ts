import { Request, Response } from 'express';
import { checkUserExists } from '../services/LoginService';

export const loginUser = async (req: Request, res: Response): Promise<void> => {
  const { userName, password } = req.body;
  if (!userName || !password) {
    res.status(400).json({ exists: false, message: 'Missing userName or password' });
    return;
  }
  try {
    const result = await checkUserExists(userName, password);
    res.json(result);
    return;
  } catch (error) {
    res.status(500).json(error);
    return;
  }
};
