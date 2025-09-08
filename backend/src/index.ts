import { createServer } from './server.js';
const port = Number(process.env.PORT || 8080);
const app = await createServer();
app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
