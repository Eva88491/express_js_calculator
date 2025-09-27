// server.js
// --------------------------------------
// Simple Kids Calculator using ExpressJS
// --------------------------------------

const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// Serve static files (CSS, JS if needed)
app.use(express.static(path.join(__dirname, "public")));

// GET - show calculator form
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

// POST - handle calculation
app.post("/calculate", (req, res) => {
  const { num1, num2, operation } = req.body;

  // Validate inputs
  if (isNaN(num1) || isNaN(num2) || num1 === "" || num2 === "") {
    return res.send("<h2 style='color:red;'>❌ Invalid input! Please enter numbers only.</h2><a href='/'>Go Back</a>");
  }

  const a = parseFloat(num1);
  const b = parseFloat(num2);
  let result;

  switch (operation) {
    case "add":
      result = a + b;
      break;
    case "subtract":
      result = a - b;
      break;
    case "multiply":
      result = a * b;
      break;
    case "divide":
      if (b === 0) {
        return res.send("<h2 style='color:red;'>❌ Cannot divide by zero!</h2><a href='/'>Go Back</a>");
      }
      result = a / b;
      break;
    default:
      return res.send("<h2 style='color:red;'>❌ Invalid operation!</h2><a href='/'>Go Back</a>");
  }

  res.send(`
    <h2>Result: ${a} ${operation} ${b} = <strong>${result}</strong></h2>
    <a href="/">🔙 Try Again</a>
  `);
});

// Start server
app.listen(PORT, () => {
  console.log(`Calculator running at http://localhost:${PORT}`);
});
