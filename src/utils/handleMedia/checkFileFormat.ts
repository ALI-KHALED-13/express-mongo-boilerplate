import fileTypeChecker from "file-type-checker";
import fs from "fs";


const checkFileFormat = async (file: IUploadedFile, allowedFormats: string[])=> {
  
  const fileBuffer = fs.readFileSync(file.path);
  const uint8Array = new Uint8Array(fileBuffer);
  
  const result = await fileTypeChecker.detectFile(uint8Array);
  
  if (!result){
    throw new Error("file format unknown")
  }
  const {extension : ext, mimeType: mime} = result;

  if (!allowedFormats.includes(ext)){
    throw new Error(`file format '${ext}' is not allowed for this field`);
  }

  return {ext, mime, fileBuffer}
}

export default checkFileFormat;
