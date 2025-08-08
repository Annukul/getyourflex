import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import { getPresignedUrl } from "./lib/s3-upload";
import cors from "cors";

const S3_BUCKET = process.env.APP_S3_BUCKET as string;
const INF_S3_BUCKET = process.env.INF_S3_BUCKET as string;

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

app.use(cors());

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get("/api/upload-url", async (req: Request, res: Response) => {
  console.log("GET /api/upload-url");
  const fileName = req.query.fileName as string;
  const presignedUrl = await getPresignedUrl(fileName, S3_BUCKET);

  res.status(200).json({ url: presignedUrl });
});

app.get("/api/inf/upload-url", async (req: Request, res: Response) => {
  console.log("GET /api/inf/upload-url");
  const fileName = req.query.fileName as string;
  const presignedUrl = await getPresignedUrl(fileName, INF_S3_BUCKET);

  res.status(200).json({ url: presignedUrl });
});

app.get("/ping", (req: Request, res: Response) => {
  res.send("pong");
});

app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});
