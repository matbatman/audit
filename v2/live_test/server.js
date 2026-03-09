import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const staticPath = path.join(__dirname, 'app');

console.log('STATIC PATH:', staticPath);

const app = express();
app.use(express.static(staticPath));

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000/login.html');
});
