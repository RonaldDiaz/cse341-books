// Import Express at the top of the file.
import express from "express";
import router from "./src/router.js";

// Create an Express application instance.
const app = express();

// Add JSON request body middleware
app.use(express.json());
app.use(router);
// Add a root route (GET /) that returns a short JSON response with a status code of 200.
app.get('/', (req, res) => {
    return res.status(200).json({ message: 'Server is runing' });
});

// Export the app
export default app;