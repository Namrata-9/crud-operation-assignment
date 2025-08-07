require("dotenv").config();
const express = require("express");
const session = require("express-session");
const flash = require("express-flash");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

// Database connection
const db = require("./config/db");

// EJS
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Body Parser
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Express session (updated config)
app.use(
  session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false,
      maxAge: 24 * 60 * 60 * 1000,
    },
  })
);

// Express flash
app.use(flash());

// Static folder
app.use(express.static(path.join(__dirname, "public")));

// Add this middleware BEFORE your routes
app.use((req, res, next) => {
  res.locals.success_msg = req.flash("success_msg") || [];
  res.locals.error_msg = req.flash("error_msg") || [];
  next();
});

// Routes
app.use("/", require("./routes/categoryRoutes"));
app.use("/", require("./routes/productRoutes"));

app.get("/", (req, res) => res.render("index"));

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
