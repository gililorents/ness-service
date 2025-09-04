import { Request, Response } from "express";
import { saveMessage } from "../services/ChatService";
import { broadcastMessage } from "../services/ChatStreamService";

export const postMessage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { encryptedMessage, encryptedAesKey, iv } = req.body;

    if (!encryptedMessage || !encryptedAesKey || !iv) { res.status(400).json({ error: "Missing text" }); return; }
    const saved = await saveMessage(encryptedMessage, res.locals.userId);
    broadcastMessage({ encryptedMessage, encryptedAesKey, iv }, res.locals.userId);
    res.status(201).json({ message: "Message saved and broadcasted successfully" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Internal server error" });
  }
};
