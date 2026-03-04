const express = require("express");
const app = express();
const port = 3001;

// 환경변수 로드
require("dotenv").config();

// DB [supabase 연동] - 민감 정보는 .env에서 읽어오기
const { createClient } = require("@supabase/supabase-js");
const URL = process.env.SUPABASE_URL;
const KEY = process.env.SUPABASE_KEY;

if (!URL || !KEY) {
  console.error(
    "Missing SUPABASE_URL or SUPABASE_KEY in environment. See server/.env.example",
  );
  process.exit(1);
}

const supabase = createClient(URL, KEY);

// CORS 에러 해결
const cors = require("cors");
const corsOptions = {
  origin: ["http://localhost:3000", "https://itescaperoom.vercel.app"], // 내가 허락해줄 도메인
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE", // Allowed HTTP methods
  credentials: true, // Allow sending cookies/authorization headers
  allowedHeaders: ["Content-Type"], // Allowed request headers
};

// CORS 해결을 위한 미들웨어
app.use(cors(corsOptions));
// JSON 형식 읽기 위한 미들웨어
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/reserve", async (req, res) => {
  // supabase에서 table 불러올때 대소문자 유의하기
  const { data } = await supabase.from("Rooms").select("*");
  res.json({ data });
});

app.post("/reserve", async (req, res) => {
  const { id, date, time, name, phone, participants } = req.body;
  try {
    const { data, error, status, statusText } = await supabase
      .from("Rooms")
      .insert({
        roomid: id,
        date,
        time: time + ":00",
        name,
        phone,
        participants,
      });

    if (error) {
      console.error("Supabase insert error:", error);
      return res
        .status(500)
        .json({ msg: "Error", error: error.message || error });
    }

    console.log("Insert successful:", status, statusText);
    return res.status(201).json({ msg: "Created", data });
  } catch (err) {
    console.error("Unexpected error in /reserve:", err);
    return res.status(500).json({ msg: "Error", error: err.message || err });
  }
});

app.listen(port, () => {
  console.log(`${port}번 포트로 로딩성공`);
});
