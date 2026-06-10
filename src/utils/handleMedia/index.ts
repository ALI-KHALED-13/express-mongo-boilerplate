
import uploadFile from "./uploadFile";
import uploadPhoto from "./uploadPhoto";
import {createSignedUrl} from "./populateMediaUrl";
import deleteMedia from "./deleteMedia";
import checkFileFormat from "./checkFileFormat";
import optimizeImage from "./optimizeImage";
import optimizeRemoteImg from "./optimizeRemoteImg";
import storageClient from "./storageClient";

import moveS3File from './moveS3File';

export {
  uploadPhoto,
  createSignedUrl,
  deleteMedia,
  checkFileFormat,
  optimizeImage,
  optimizeRemoteImg,
  storageClient,
  uploadFile,
  moveS3File
}