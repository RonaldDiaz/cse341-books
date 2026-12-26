// Import the app from app.js.
import app from "./app.js";
// Import the database connection function from database.js.
import { connectToDb } from "./src/db/connect.js";

// Set up a PORT constant using the PORT environment variable.
const PORT = process.env.PORT;

// Throw an error if PORT is missing so you know immediately if the .env file is not being read.
if (!PORT) {
  throw new Error('PORT is not defined. Make sure your local npm scripts reference the .env file with --env-file=.env, or define PORT in your hosted environment settings.');
}

async function startServer() {
  try {
    // Connect to the database before starting the server.
    await connectToDb();
    //Start the server and have it listen on the specified port.
    app.listen(PORT, () => {
      console.log(`Server is running on 127.0.0.1:${PORT}`);
    });
  } catch (error) {
    console.error('Error connecting to the database:', error);
    process.exit(1);
  }
}

await startServer();

