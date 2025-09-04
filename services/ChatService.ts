import Message from "../models/Message";

export const saveMessage = async (encryptedText: string, senderId?: string) => {
  const newMessage = new Message({
    senderId: senderId || null,
    text: encryptedText,
    time: new Date(),
  });

  return await newMessage.save();
};
