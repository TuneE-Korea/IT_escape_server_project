const express = require("express");
const app = express();
const port = 3001;

// DB [superbase 연동]
const { createClient } = require("@supabase/supabase-js");
const KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN1cHh4ZnNzbXBvaGhrZndicXR1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYzNjg4MTcsImV4cCI6MjA3MTk0NDgxN30.zOmYg0vFpi8af-6DmNUXaRoKKPRELvESOUAWymzsYHY";
const URL = "https://cupxxfssmpohhkfwbqtu.supabase.co";
const supabase = createClient(URL, KEY);

// CORS 에러 해결
const cors = require("cors");
const corsOptions = {
  origin: ["http://localhost:3000"], // 내가 허락해줄 도메인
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
  const { statusText } = await supabase.from("Rooms").insert({
    roomid: id,
    date,
    time: time + ":00",
    name,
    phone,
    participants,
  });
  res.json({ msg: statusText });
});

app.listen(port, () => {
  console.log(`${port}번 포트로 로딩성공`);
});
