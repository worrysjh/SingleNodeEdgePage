import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const GRAPH_PATH = path.join(__dirname, "data", "graph.json");

// 그래프 조회
app.get("/api/graph", (req, res) => {
  fs.readFile(GRAPH_PATH, "utf-8", (err, text) => {
    if (err) {
      console.error("[READ ERROR]", err.code, GRAPH_PATH);
      return res.status(500).json({
        error: "GRAPH_READ_FAILED",
        code: err.code,
        path: GRAPH_PATH,
      });
    }
    try {
      const json = JSON.parse(text); // ← 서버에서 파싱
      return res.json(json); //    파싱 성공 시 반환
    } catch (e) {
      console.error("[JSON PARSE ERROR]", e.message);
      return res.status(500).json({
        error: "GRAPH_INVALID_JSON",
        message: e.message,
      });
    }
  });
});

// (선택) 그래프 업데이트
app.post("/api/graph", (req, res) => {
  fs.writeFile(GRAPH_PATH, JSON.stringify(req.body, null, 2), (err) => {
    if (err) return res.status(500).json({ error: "write failed" });
    res.json({ ok: true });
  });
});

// 배포용: client 빌드 결과를 /embed에서 제공
const distPath = path.join(__dirname, "../client/dist");
if (fs.existsSync(distPath)) {
  app.use("/embed", express.static(distPath));
  app.get("/embed/*", (_, res) =>
    res.sendFile(path.join(distPath, "index.html"))
  );
}

app.listen(PORT, () => console.log(`Server running http://localhost:${PORT}`));
