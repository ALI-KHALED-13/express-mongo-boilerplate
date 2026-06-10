import { Request } from "express";


const getHost =(req:Request)=> {
  return (
    (process.env.NODE_ENV !== 'dev'? 'https' : req.protocol) + '://' +  req.get('host')
  );
}

export default getHost;