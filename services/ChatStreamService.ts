import { ServerResponse } from "http";
import { Response } from "express";


export type SSEResponse = Response & ServerResponse;

type Client = { userId: string; res: SSEResponse };
const clients: Client[] = [];

export const addClient = (userId: string, res: SSEResponse) => {
  clients.push({ userId, res });
};

export const removeClient = (userId: string) => {
  const idx = clients.findIndex(c => c.userId === userId);
  if (idx !== -1) clients.splice(idx, 1);
};
// 🚨 שידור ההודעה כ-object שלם עם השדות המוצפנים
export const broadcastMessage = (
  msg: { encryptedMessage: string; encryptedAesKey: string; iv: string },
  senderId: string
) => {
  const payload = `data: ${JSON.stringify(msg)}\n\n`;

  for (const c of [...clients]) {
    try {
      if (c.res.writableEnded || (c.res as any).destroyed) {
        removeClient(c.userId);
        continue;
      }

      // 🚨 לא לשדר למי ששולח את ההודעה
      if (senderId && c.userId === senderId) {
        continue;
      }

      c.res.write(payload);
    } catch {
      removeClient(c.userId);
    }
  }
};
