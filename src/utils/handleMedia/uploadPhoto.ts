
import { MAX_FILE_SIZE } from "../../enum.constants";
import checkFileFormat from "./checkFileFormat";
import optimizeImage from "./optimizeImage";
import uploadFile from "./uploadFile";

const uploadPhoto = async (file: IUploadedFile, fileUniqueName:string, allowedFormats = ["png", "webp", "jpg", "jpeg", "gif", "heic"])=> {

  if (!file) throw new Error("no file was passed");
  if (!fileUniqueName) throw new Error("file naming error");
  if (file.size > MAX_FILE_SIZE){
    throw new Error(`file ${file.name} exceeded the maximum size limit of ${MAX_FILE_SIZE / (1024 * 1024)}MB`);
  }

  const {ext, mime} = await checkFileFormat(file, allowedFormats);

  if (!mime.startsWith("image")){
    throw new Error("file is not an image");
  }
  
  let optimizedImage = await optimizeImage(file, ext, file.fieldName === 'face');

  //field name specify the folder
  const fileKey = `${file.fieldName}s/${fileUniqueName}.${ext}`;

  return await uploadFile(fileKey, mime, optimizedImage || file)
}

export default uploadPhoto