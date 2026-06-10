import { DeleteObjectCommand, DeleteObjectsCommand } from "@aws-sdk/client-s3";
import storageClient from "./storageClient";



const deleteMedia = async(fileKey : string | undefined | string[])=> {
  if (!fileKey){
    throw new Error("file key isn't provided")
  }
  if (fileKey instanceof Array){
    const manyDeleteCommad = new DeleteObjectsCommand({
      Bucket: process.env.BUCKET_NAME,
      Delete: {
        Objects: fileKey.map(key=> ({ Key: key })),
      },
    });
    await storageClient.send(manyDeleteCommad);

  } else {
    const deleteCommad = new DeleteObjectCommand({
      Bucket: process.env.BUCKET_NAME,
      Key: fileKey,
    });
    await storageClient.send(deleteCommad);
  }
  
}

export default deleteMedia;