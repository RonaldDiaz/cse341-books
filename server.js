// Import the app from app.js.
import app from "./app.js";

// Set up a PORT constant using the PORT environment variable.
const PORT = process.env.PORT || 3000;

// Throw an error if PORT is missing so you know immediately if the .env file is not being read.
if (!PORT) {
  throw new Error('PORT is not defined. Make sure your local npm scripts reference the .env file with --env-file=.env, or define PORT in your hosted environment settings.');
}

//Start the server and have it listen on the specified port.
app.listen(PORT, () => {
  console.log(`Server is running on 127.0.0.1:${PORT}`);
});