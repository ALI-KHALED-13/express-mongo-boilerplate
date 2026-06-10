import { NextFunction, Request, Response} from "express"
import mongoose from "mongoose";
export * from "./customErrors";



const handleError =(err:any, res:Response)=> {
  let statusCode, message, errorFields;
  switch (err.code){
    case undefined:
      if (err.name === "ValidationError"){//mongoose
        statusCode = 400;
        errorFields = Object.values(err.errors).map((error: any)=> ({field: error.path, kind: error.kind, message: error.message}));

        message = Object.keys(err.errors).reduce((msg, key)=> {
          msg += err.errors[key].message + ", ";
          return msg;
        }, "").trim();
      } else {// programmtic error
        statusCode = 500; 
        message = "internal server Error: " + err.message;
        //Sentry.captureException(err);
      }
      break;
    case 11000: // request tried to dublicate a saved unique key (mongoDb error)
      let repeatedField = Object.keys(err.keyValue)[0];
      errorFields = [{field: repeatedField, kind: "duplicate", message: `this ${repeatedField} is already used!`}]
      statusCode = 422;
      message = `this ${repeatedField} is already used before!`;
      break;
    case 401:
      statusCode = 401;
      message = err.message;
      break;
    case 404:
      statusCode = 404;
      message = err.message;
      break;
    default:
      statusCode = 400;
      message = err.message
      //Sentry.captureException(err);
  }
  console.log(err);
  res.status(statusCode).json({message, errorFields})
}

export const catchErrors =(
  controller: Function
)=> (req:Request, res:Response, next:NextFunction)=> {

  let session: mongoose.ClientSession;
  async function f () {
    session = await mongoose.startSession();

    session.startTransaction();
    return controller(req, res, next, session)
  }
  

  return Promise
  .resolve(f())
  .catch(err=> {
    session?.abortTransaction();
    handleError(err, res)
  })
  .finally(()=> session?.endSession())
}