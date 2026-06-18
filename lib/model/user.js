let mongodb = require("mongodb");
let MongoClient = mongodb.MongoClient;
let dotenv = require("dotenv");
let bcrypt = require("bcrypt");

let url = `mongodb+srv://${process.env.USERNAME_MONGODB}:${process.env.PASSWORD_MONGODB}@nglku-cluster.ilygrlp.mongodb.net/?retryWrites=true&w=majority`;

const adduser = (nama, ig, createtime, editetime) => {
  return new Promise((resolve, reject) => {
    MongoClient.connect(
      url,
      { useNewUrlParser: true, useUnifiedTopology: true },
      function (err, db) {
        if (err) throw err;
        let dbo = db.db("nglku_db");

        let myobj = {
          nama: nama,
          ig:ig,
          createtime: createtime,
          editetime: editetime,
        };
        dbo.collection("user").insertOne(myobj, function (err, res) {
          if (err) throw err;
          if (err) reject("error add user");
          resolve("success add user " + res.insertedId);
          db.close();
        });
      }
    );
  });
};

const edituser = (nama, ig, editetime) => {
  return new Promise((resolve, reject) => {
    MongoClient.connect(
      url,
      { useNewUrlParser: true, useUnifiedTopology: true },
      function (err, db) {
        if (err) throw err;
        let dbo = db.db("nglku_db");
        let myobj = {
          nama: nama,
          ig: ig,
          editetime: editetime,
        };
        dbo
          .collection("user")
          .updateOne({ nama: nama }, { $set: myobj }, function (err, result) {
            if (err) {
                reject(err);
              } else {
                  resolve({
                    status: "success",
                    message: "Berhasil mengubah data user",
                  });
                  
              }
              db.close();
           
          });
      }
    );
  });
};

const deleteuser = (nama) => {
  return new Promise((resolve, reject) => {
    MongoClient.connect(
      url,
      { useNewUrlParser: true, useUnifiedTopology: true },
      function (err, db) {
        if (err) throw err;
        let dbo = db.db("nglku_db");
        dbo.collection("user").deleteOne({ nama: nama }, function (err, obj) {
          if (err) throw err;
          return "success delete user";
          db.close();
        });
      }
    );
  });
};

const showuser = (nama) => {
  return new Promise((resolve, reject) => {
    MongoClient.connect(
      url,
      { useNewUrlParser: true, useUnifiedTopology: true },
      function (err, db) {
        if (err) throw err;
        let dbo = db.db("nglku_db");
        dbo.collection("user").findOne({ nama: nama }, (err, result) => {
          if (err) {
            reject(err);
          } else {
              resolve({
                status: "success",
                data: result,
              });
            db.close();
          }
        });
      }
    );
  });
};

const showalluser = () => {
  return new Promise((resolve, reject) => {
    MongoClient.connect(
      url,
      { useNewUrlParser: true, useUnifiedTopology: true },
      function (err, db) {
        if (err) throw err;
        let dbo = db.db("nglku_db ");
        dbo
          .collection("user")
          .find({})
          .toArray(function (err, result) {
            if (err) throw err;
            return result;
            db.close();
          });
      }
    );
  });
};

module.exports = {
  adduser,
  edituser,
  deleteuser,
  showuser,
  showalluser,
};
