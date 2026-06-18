// Init Path
__path = process.cwd();
// End Init Path

// Init let Express JS, Cors, Secure, Request, Axios, Dotenv, Fs
let express = require("express");
let secure = require("ssl-express-www");
let cors = require("cors");
let request = require("request");
let axios = require("axios");
let fetch = require("node-fetch");
let dotenv = require("dotenv").config();
let fs = require("fs");

// Init Router
var router = express.Router();

// Init Controller and Model
let { indexController, indexModel } = require("./../lib");


// set header api
router.use(function (req, res, next) {
  res.setHeader("X-Powered-By", "Nglku");
  res.setHeader("contact", "nabilsahsadacode@gmail.com");
  next();
});
router.get("/", function (req, res, next) {
    res.status(406).json({
        status: 406,
        message: "Params Is Empty",
    });
})
// Init Router
router.use("/user", indexController.userController)
router.use("/pesan", indexController.pesanController)

router.use(function (req, res) {
    res
      .status(404).json({
        status: 404,
        message: "Not Found",
      });
  });

module.exports = router;
