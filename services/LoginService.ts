import { ObjectId } from 'mongoose';
import User, { IUser } from '../models/User';
const jwt = require('jsonwebtoken')

export const checkUserExists = async (userName: string, password: string) => {
  try {
    // מחפש יוזר עם שם וסיסמה תואמים
    const user: IUser | null = await User.findOne({ username: userName, password });
    if (user) {
      const userId: string = (user._id as ObjectId).toString();
      return createJwt(userId);
    }
  } catch (error) {
    console.error('user not found', error);
    throw 'user not found';
  }
};

const createJwt = async (userId: string) => {
  const token = jwt.sign({ _id: userId }, process.env.SECRET_STRING!, { expiresIn: "9h" });
  return token;
};