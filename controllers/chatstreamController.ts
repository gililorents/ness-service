import { Request } from "express";
// import { v4 as uuidv4 } from "uuid";
import { addClient, removeClient, SSEResponse } from "../services/ChatStreamService";

export const streamMessages = (req: Request, res: SSEResponse): void => {
  // const clientId = uuidv4();
  const userId = res.locals.userId;

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("X-Accel-Buffering", "no"); // ל-Nginx
 
  addClient(userId, res);
  res.write(': connected\n\n');
  const hb = setInterval(() => {
    res.write(`data: ${JSON.stringify({ type: "keepalive" })}\n\n`);
  }, 30000);
  
  req.on("close", () => {
    clearInterval(hb);
    removeClient(userId);
  });
};
