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
let { pesanModel } = require("../model");

// Init Router
router.get("/buatPesan", async (req, res, next) => {
    var data = {
      to: req.query.to,
      pesan: req.query.pesan,
      userData:{
        IpAddress: req.ip,
        browser: req.useragent.browser,
        version: req.useragent.version,
        os: req.useragent.os,
        platform: req.useragent.platform,
        source: req.useragent.source,
      },
      createtime: (timestamp = new Date().toLocaleString("id-ID")),
      editetime: (timestamp = new Date().toLocaleString("id-ID")),
    };
    if (!data.to || !data.pesan)
      return res.status(406).json({
        status: "error",
        message: "Salah Satu Query Tidak Boleh Kosong!",
      });
    pesanModel
      .addpesan(data.to, data.pesan, data.userData, data.createtime, data.editetime)
      .then((result) => {
        res.status(200).json({
          status: "success",
          code: 200,
          message: "Berhasil Menambahkan User!",
          result: result,
        });
      });
  });
  
  router.get("/lihatPesan", async (req, res, next) => {
    var data = {
      to: req.query.to,
    };
    if (!data.to)
      return res.status(406).json({
        status: "error",
        message: "Salah Satu Query Tidak Boleh Kosong!",
      });
      pesanModel.showpesan(data.to).then((result) => {
        res.status(200).json({
          status: "success",
          code: 200,
          message: "Berhasil Liat Pesan!",
          result: result,
        });
      }); 
  });
  
  router.get("/editPesan", async (req, res, next) => {
      var data = {
        to: req.query.to,
        pesan: req.query.pesan,
        userData:{
          IpAddress: req.ip,
          browser: req.useragent.browser,
          version: req.useragent.version,
          os: req.useragent.os,
          platform: req.useragent.platform,
          source: req.useragent.source,
        },
          editetime: (timestamp = new Date().toLocaleString("id-ID")),
      };
      if (!data.to || !data.pesan)
          return res.status(406).json({
              status: "error",
              message: "Salah Satu Query Tidak Boleh Kosong!",
          });
      pesanModel.editpesan(data.to, data.pesan, data.userData, data.editetime).then((result) => {
        res.status(200).json({
          status: "success",
          code: 200,
          message: "Berhasil edit Pesan!",
          result: result,
        });
      });
  });

  

module.exports = router;
