import { GetObjectCommand } from "@aws-sdk/client-s3";
import {getSignedUrl} from "@aws-sdk/s3-request-presigner"
import storageClient from "./storageClient";

const keysCache : {[key: string]: { // instance-scoped optimization to prevent excessive urls ceration (move to redis for more scalibilty)
  url: string;
  cachingDate: Date;
}} = {};

const EXPIRY_SECONDS = 172800; // 2 days

export const createSignedUrl = async (fileKey: string, expirySeconds?: number, ignoreCache?: boolean)=>{
  if (!(fileKey in keysCache) || ignoreCache || keysCache[fileKey].cachingDate.getTime() < Date.now() - (EXPIRY_SECONDS / 2) * 1000){ // 1 day local caching
    let bucket = process.env.BUCKET_NAME;
    let key = fileKey;

    // Support full S3 URIs of the form s3://bucket/key
    if (fileKey.startsWith("s3://")) {
      const withoutScheme = fileKey.slice("s3://".length);
      const firstSlash = withoutScheme.indexOf("/");

      if (firstSlash > 0) {
        bucket = withoutScheme.slice(0, firstSlash);
        key = withoutScheme.slice(firstSlash + 1);
      }
    }

    const getCommand = new GetObjectCommand({
      Bucket: bucket,
      Key: key
    });
    
    const url = await getSignedUrl(storageClient, getCommand, {expiresIn: expirySeconds || EXPIRY_SECONDS}); 
    keysCache[fileKey] = {url, cachingDate: new Date()}
  }
  

  return keysCache[fileKey].url;
}
