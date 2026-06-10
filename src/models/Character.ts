import mongoose from "mongoose";
import { isDate } from "validator";


const CharacterSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  gender: {
    type: String,
    required: true,
    enum: ["male", "female"]
  },
  DOB: {
    type: String,
    required: true,
    validate: {
      validator: (dateStr:string)=> {
        if (!isDate(dateStr)){
          throw new Error("Date must be a valid iso date")
        }
        return true
      }
    }
  },
  isDeleted: Boolean,
}, {timestamps: true})


export default mongoose.model<ICharacter & mongoose.Document>("Character", CharacterSchema, "Characters")