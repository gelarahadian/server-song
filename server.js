const express = require("express");
const app = express();
const PORT = 3000;

// Dummy data
const musics = [
  {
    id: 1,
    judul: "Shape of You",
    rating: 4.8,
    tahun_rilis: 2017,
    deskripsi:
      "Lagu pop dari Ed Sheeran yang menjadi salah satu lagu paling populer di dunia, dengan beat yang catchy dan lirik romantis.",
    poster: "https://i.scdn.co/image/ab67616d0000b273f0d4a58a5672a3c9b8b9e3b6",
    preview_url: "https://p.scdn.co/mp3-preview/123abc",
  },
  {
    id: 2,
    judul: "Blinding Lights",
    rating: 4.9,
    tahun_rilis: 2019,
    deskripsi:
      "Hits dari The Weeknd yang bernuansa retro synthwave, dengan melodi energik dan video klip penuh warna neon.",
    poster: "https://i.scdn.co/image/ab67616d0000b273d9d3e6a9a18b9c45cda8d9e7",
    preview_url: "https://p.scdn.co/mp3-preview/456def",
  },
  {
    id: 3,
    judul: "Levitating",
    rating: 4.7,
    tahun_rilis: 2020,
    deskripsi:
      "Lagu dance-pop dari Dua Lipa yang penuh energi dan cocok untuk suasana pesta.",
    poster: "https://i.scdn.co/image/ab67616d0000b273af8a3a4f4f10b5d0fcb02c2e",
    preview_url: "https://p.scdn.co/mp3-preview/789ghi",
  },
  {
    id: 4,
    judul: "Someone Like You",
    rating: 4.9,
    tahun_rilis: 2011,
    deskripsi:
      "Ballad emosional dari Adele yang bercerita tentang kehilangan dan perasaan tulus setelah perpisahan.",
    poster: "https://i.scdn.co/image/ab67616d0000b273a1d1f6b0b46c8efb4a3e1b4d",
    preview_url: "https://p.scdn.co/mp3-preview/012jkl",
  },
  {
    id: 5,
    judul: "Counting Stars",
    rating: 4.6,
    tahun_rilis: 2013,
    deskripsi:
      "Lagu pop-rock dari OneRepublic dengan lirik yang menggambarkan perjuangan antara ambisi dan keimanan.",
    poster: "https://i.scdn.co/image/ab67616d0000b2733d0b4c8e9a65cb6fbb8f7e65",
    preview_url: "https://p.scdn.co/mp3-preview/345mno",
  },
];

// Middleware untuk JSON
app.use(express.json());

// Endpoint: list semua musik
app.get("/api/musics", (req, res) => {
  res.json(musics);
});

// Endpoint: detail musik berdasarkan ID
app.get("/api/musics/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const music = musics.find((m) => m.id === id);

  if (!music) {
    return res.status(404).json({ message: "Music not found" });
  }

  res.json(music);
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`🎶 Server running at http://localhost:${PORT}`);
});
