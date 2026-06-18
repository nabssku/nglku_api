let mongodb = require("mongodb");
let MongoClient = mongodb.MongoClient;
let dotenv = require("dotenv");
let bcrypt = require("bcrypt");

let url = `mongodb+srv://${process.env.USERNAME_MONGODB}:${process.env.PASSWORD_MONGODB}@nglku-cluster.ilygrlp.mongodb.net/?retryWrites=true&w=majority`;

const addpesan = (to, pesan, userData, createtime, editetime) => {
  return new Promise((resolve, reject) => {
    MongoClient.connect(
      url,
      { useNewUrlParser: true, useUnifiedTopology: true },
      function (err, db) {
        if (err) throw err;
        let dbo = db.db("nglku_db");

        let myobj = {
          to: to,
          pesan:pesan,
          userdata: userData,
          createtime: createtime,
          editetime: editetime,
          
        };
        dbo.collection("pesan").insertOne(myobj, function (err, res) {
          if (err) throw err;
          if (err) reject("error add user");
          resolve("success add pesan " + res.insertedId);
          db.close();
        });
      }
    );
  });
};

const editpesan = (to, pesan, userData, editetime) => {
  return new Promise((resolve, reject) => {
    MongoClient.connect(
      url,
      { useNewUrlParser: true, useUnifiedTopology: true },
      function (err, db) {
        if (err) throw err;
        let dbo = db.db("nglku_db");
        let myobj = {
          to: to,
          pesan:pesan,
          userdata: userData,
          editetime: editetime,
        };
        dbo
          .collection("pesan")
          .updateOne({ to:to }, { $set: myobj }, function (err, result) {
            if (err) {
                reject(err);
              } else {
                  resolve({
                    status: "success",
                    message: "success edit pesan",
                  });
                  
              }
              db.close();
           
          });
      }
    );
  });
};

const deletepesan = (to) => {
  return new Promise((resolve, reject) => {
    MongoClient.connect(
      url,
      { useNewUrlParser: true, useUnifiedTopology: true },
      function (err, db) {
        if (err) throw err;
        let dbo = db.db("nglku_db");
        dbo.collection("pesan").deleteOne({ to:to }, function (err, obj) {
          if (err) throw err;
          return "success delete pesan";
          db.close();
        });
      }
    );
  });
};

const showpesan = (to) => {
  return new Promise((resolve, reject) => {
    MongoClient.connect(
      url,
      { useNewUrlParser: true, useUnifiedTopology: true },
      function (err, db) {
        if (err) throw err;
        let dbo = db.db("nglku_db");
        dbo.collection("pesan").find({ to:to }).project({_id:0}).toArray(function (err, result) {
          if (err) reject(err);
          resolve(result);
          db.close();
        });
      }
    );
  });
};

const showallpesan = () => {
  return new Promise((resolve, reject) => {
    MongoClient.connect(
      url,
      { useNewUrlParser: true, useUnifiedTopology: true },
      function (err, db) {
        if (err) throw err;
        let dbo = db.db("nglku_db ");
        dbo
          .collection("pesan")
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
  addpesan,
  editpesan,
  deletepesan,
  showpesan,
  showallpesan,
};
