import { CopyObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import storageClient from "./storageClient";

async function moveS3File(sourceKey: string, destinationKey: string) {
  try {
    const bucketName =  process.env.BUCKET_NAME;
    // Step 1: Copy the file to the new location
    const copyCommand = new CopyObjectCommand({
      Bucket: bucketName,
      CopySource: `${bucketName}/${sourceKey}`, // Source must be in format: bucket/key
      Key: destinationKey
    });
    
    await storageClient.send(copyCommand);
    console.log(`File copied from ${sourceKey} to ${destinationKey}`);
    
    // Step 2: Delete the original file
    const deleteCommand = new DeleteObjectCommand({
      Bucket: bucketName,
      Key: sourceKey
    });
    
    await storageClient.send(deleteCommand);
    console.log(`Original file deleted: ${sourceKey}`);
    
    return { success: true, newKey: destinationKey };
  } catch (error) {
    console.error('Error moving file:', error);
    return {success: false}
  }
}

export default moveS3File