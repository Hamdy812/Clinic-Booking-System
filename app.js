const dotenv = require("dotenv");
dotenv.config();
const express=require("express")
const cors = require("cors");
const helmet = require("helmet");
const hpp=require('hpp')
const PORT=process.env.PORT
const morgan = require("morgan");
const DataBase=require("./db/dbconnect")
const app=express();
const auth=require('./routes/Auth')
const doctor=require('./routes/Doctor')
const appointment=require('./routes/Appointment')
const patient=require('./routes/Patient')
const paymentr=require('./routes/Payment')
const payment=require('./controllers/Payment')

app.post(
  '/webhook',
  express.raw({ type: 'application/json' }),
  payment.webhookCheckout
);

//middlewares
app.use(express.json());
app.use(helmet());
app.use(cors());
app.use(hpp());


//routes
app.use('/user',auth)
app.use('/doctor',doctor)
app.use('/appointment',appointment)
app.use('/patient',patient)
app.use('/payment',paymentr)


//DB connection
DataBase();

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
  console.log(`mode : ${process.env.NODE_ENV}`);
}
app.listen(PORT,()=>{
    console.log(`app listen on port :${PORT}`)
});