import "dotenv/config";

import { DbConnected } from "./config/db.js";
import app from "./app.js";

const PORT = process.env.PORT || 3000;

export default function startServer(port = PORT) {
  app.listen(port, async () => {
    await DbConnected();
    console.log(`Server running on http://localhost:${port}`);
  });
}
