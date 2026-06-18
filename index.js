//Init Path
__path = process.cwd();
// End Init Path

// Init let Express JS, Cors, Secure
let express = require("express");
let cors = require("cors");
let secure = require("ssl-express-www");
let useragent = require("express-useragent");
let expressip = require("express-ip");

// Const PORT
const PORT = process.env.PORT || 8080 || 5000 || 3000;

// Init Parsing
let bodyParser = require("body-parser");
let cookieParser = require("cookie-parser");


// let For Router
let nglku = require("./routes/nglku");

// Init Express JS
let app = express();

// app use
app.use(cookieParser());
app.set("trust proxy", true);
app.set("json spaces", 2);
app.use(
  bodyParser.urlencoded({
    extended: true,
  })
);
app.use(useragent.express());
app.use(expressip().getIpInfoMiddleware);
app.use(cors());
app.use(secure);
app.use(express.static("public"));
// End app use

// Router
app.get("/", (req, res) => {
  res.status(200).json({
    status: 200,
    message: "Welcome To NGLKU API To Get Value Check /apiformat",
  });
});

app.use("/nglku", nglku);

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});

module.exports = app;
