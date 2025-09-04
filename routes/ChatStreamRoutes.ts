import { Router } from "express";
import { streamMessages } from "../controllers/chatstreamController";

const router = Router();

router.get("/", streamMessages);

export default router;
