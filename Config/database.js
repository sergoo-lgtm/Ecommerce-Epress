const express = require("express");
const morgan = require("morgan");
const mongoose = require("mongoose");

const dbConnection = () => {
    mongoose
  .connect(process.env.DB_URI)
  .then((conn) => {
    console.log("Connected to Database✅");
  })
  .catch((err) => {
    console.log(err);
  });
};

module.exports = dbConnection;