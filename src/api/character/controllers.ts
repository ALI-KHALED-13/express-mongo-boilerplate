import { Request, Response } from "express";
import Character from "../../models/Character";
//import { createSignedUrl } from "../../utils";


export const getUserCharacters = async(req: Request, res: Response)=> {
  const ownerId = req.user._id;

  const usercharacters = await Character.find(
    {owner: ownerId, isDeleted: {$ne: true}},
    null,
    {sort: {createdAt: -1}}
  ).lean();
  

  res.status(200).json(usercharacters);
}

