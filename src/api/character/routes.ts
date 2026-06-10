import express from "express";
import { catchErrors } from "../../utils";
//import authGuard from "../../middlewares/auth";
//import { createCharacterRateLimiter } from "../../middlewares/rate-limit";
import {
  getUserCharacters,
} from "./controllers";


const characterRouter = express.Router();

characterRouter.get('/get-my-characters', /* authGuard, */ catchErrors(getUserCharacters));


export default characterRouter;