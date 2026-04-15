const express = require(`express`);
const dotenv = require(`dotenv`);
const morgan = require("morgan");
const mongoose = require(`mongoose`);
const ApiError = require(`./Utils/ApiError`)
dotenv.config({ path: `config.env` });
const PORT = process.env.PORT;
const dbConnection = require(`./Config/database`);
const CategoryRoute = require(`./Routes/CategoryRoute`);
dbConnection();



const app = express();
app.use(express.json())

if (process.env.NODE_ENV === `development`) {
  app.use(morgan(`dev`));
  console.log(`mode is ${process.env.NODE_ENV}`);
}


app.use("/api/categories",CategoryRoute);

app.use((req,res,next) =>{
// const err = new Error(`Can't find this route: ${req.originalUrl}`);
//   err.statusCode = 404;
  next(new ApiError(`Can't find this route: ${req.originalUrl}`,404));
});

//Global handling middleware
app.use((err,req,res,next)=>{
  err.status = err.status || 500;
  err.status = err.status || `error`;
  res.status(err.statusCode || 500).json({
    status: err.status,
    error: err,
    message: err.message,
    stack: err.stack,
  });
})

app.listen(PORT, () => {
  console.log(`listen on port${PORT}`);
});
