// require("dotenv").config(); // TAMBAHAN

const express = require("express"); // Import the Express library
const router = require("./routes/api"); // Import the API routes from the routes folder
const app = express();
const db = require("./config/database"); // Import the database connection from the config folder
// const port = 3000;
app.use(express.json()); // Middleware to parse JSON request bodies
app.use(express.urlencoded()); // Middleware to parse URL-encoded request bodies
// disini letak routes sebelum pindah ke folder routes
app.use(router); // Use the imported routes in the Express app

app.get("/test-db", (req, res) => {
  db.query("SELECT 1", (err, result) => {
    if (err) {
      res.json({ error: "Database connection failed" });
    } else {
      res.json({ message: "Database connection successful", result: result });
    }
  });
});

// app.listen(process.env.PORT, () => {
//   // Start the server and listen on the port specified in the environment variables
//   console.log(`Example app listening on port ${process.env.PORT}!`);
// });

app.listen(3000, () => {
  // Start the server and listen on the port specified in the environment variables
  console.log(`Example app listening on port 3000`);
});

