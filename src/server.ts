
import express from 'express';

import path from "path"
import cors from "cors";
import mongoose from "mongoose";
import formData from "express-form-data";

import { GeneralLimiter } from './middlewares/rate-limit';
import {getHost} from './utils';
import characterRouter from './api/character/routes';

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use(cors());

// parse data with connect-multiparty.
app.use(formData.parse({uploadDir: path.join(__dirname, "./static/images"), autoClean: true}));

app.use("/static", express.static(path.join(__dirname, "./static")));

app.set('trust proxy', 1);

// General throttler/rate-limiter
app.use(GeneralLimiter)

// Routes
app.use("/api/character", characterRouter);

 
app.get('/', (req, res) => {
  console.log(getHost(req))
  res.send('Hello, World!');
});

 
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI as string;

mongoose 
.connect(MONGO_URI)
.then(()=> {
  console.log('connected to db successfully')

  app.listen(PORT, ()=> {
    console.log(`app started successfully, listening on http://localhost:${PORT}`)
   })
})
.catch((err)=> console.error(err))