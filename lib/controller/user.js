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
let router = express.Router();

// Init Model
let { userModel } = require("../model");

// Init Router
router.get("/register", async (req, res, next) => {
    var data = {
      nama: req.query.ig,
      ig: req.query.ig,
      createtime: (timestamp = new Date().toLocaleString("id-ID")),
      editetime: (timestamp = new Date().toLocaleString("id-ID")),
    };
    if (!data.nama || !data.ig )
      return res.status(406).json({
        status: "error",
        message: "Salah Satu Query Tidak Boleh Kosong!",
      });
    userModel
      .adduser(data.nama, data.ig, data.createtime, data.editetime)
      .then((result) => {
        res.status(200).json({
          status: "success",
          code: 200,
          message: "Berhasil Menambahkan User!",
          result: result,
        });
      });
  });
  
  router.get("/login", async (req, res, next) => {
    var data = {
      nama: req.query.nama,
    };
    if (!data.nama)
      return res.status(406).json({
        status: "error",
        message: "Salah Satu Query Tidak Boleh Kosong!",
      });
      userModel.showuser(data.nama).then((result) => {
        res.status(200).json({
          status: "success",
          code: 200,
          message: "Berhasil Login!",
          result: result,
        });
      }); 
  });
  
  router.get("/edit", async (req, res, next) => {
      var data = {
          nama: req.query.ig,
          ig: req.query.ig,
          editetime: (timestamp = new Date().toLocaleString("id-ID")),
      };
      if (!data.nama || !data.ig)
          return res.status(406).json({
              status: "error",
              message: "Salah Satu Query Tidak Boleh Kosong!",
          });
      userModel.edituser(data.nama, data.password, data.email, data.nohp, data.editetime).then((result) => {
          res.status(200).json({result});
      });
  });
  



module.exports = router;
