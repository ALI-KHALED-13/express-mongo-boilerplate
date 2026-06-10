import { PutObjectCommand } from "@aws-sdk/client-s3";
import storageClient from "./storageClient";
import fs from 'fs';


const uploadFile = async (fileKey: string, mime: string, file: Buffer | ReadableStream | IUploadedFile, isPublic = false)=> {
  const postCommand = new PutObjectCommand({
    Bucket: process.env.BUCKET_NAME,
    // key must be unique. otherwise, similar named files would over write each other
    Key: fileKey,
    Body: file instanceof Buffer || file instanceof ReadableStream? file : fs.createReadStream((file as IUploadedFile).path),
    ContentType: mime,
    CacheControl: "public, max-age=60, s-maxage=300",// 1 minute for broser, 5 mins for cdns
    StorageClass: "INTELLIGENT_TIERING",
    ...isPublic?{ACL: 'public-read'}:{}
  })
  await storageClient.send(postCommand);

  return fileKey;
}


export default uploadFile;