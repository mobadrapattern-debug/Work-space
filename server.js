const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.use(express.static("public"));

io.on("connection", socket => {
  console.log("👤 تم الاتصال بجهاز جديد");

  socket.on("newOrder", order => {
    console.log("📦 تم استقبال طلب جديد:", order);
    io.emit("orderToKitchen", order);
  });

  socket.on("disconnect", () => console.log("❌ تم قطع الاتصال بجهاز"));
});

http.listen(3000, () => console.log("🚀 السيرفر شغال على http://localhost:3000"));
