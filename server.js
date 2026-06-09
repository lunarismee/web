const express = require('express');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 3000;

// Serve static files từ thư mục hiện tại
app.use(express.static(path.join(__dirname)));

// Mọi route đều trả về index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log('');
  console.log('  ╔══════════════════════════════════════╗');
  console.log('  ║   ⚡ LUNARIS SURVIVAL WEBSITE        ║');
  console.log('  ║      Server đang chạy!               ║');
  console.log(`  ║   → http://160.191.243.37:${PORT}    ║`);
  console.log('  ╚══════════════════════════════════════╝');
  console.log('');
});
