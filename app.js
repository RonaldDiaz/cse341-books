// Import Express at the top of the file.
import express from "express";
import { getDb } from "./src/db/connect.js";

// Create an Express application instance.
const app = express();
// Add JSON request body middleware
app.use(express.json());
// Add a root route (GET /) that returns a short JSON response with a status code of 200.
app.get('/', (req, res) => {
    return res.status(200).json({ message: 'Server is runing' });
});

app.get('/trails', async (req, res) => {
    try {
    const trails = await getDb()
      .collection('trails')
      .find({})
      .toArray();

    return res.status(200).json(trails);
  } catch (error) {
    console.error('Failed to retrieve trails:', error.message);
    return res.status(500).json({ message: 'Failed to retrieve trails' });
  }
});

// Export the app
export default app;