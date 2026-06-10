import sharp from "sharp";



const optimizeImage = async (file : IUploadedFile, ext : string, keepAspectRatio = false)=> {
  const optimizedImage = await (
    sharp(file.path, {animated: ext == 'gif', sequentialRead: true})
    .rotate() // reads EXIF orientation and applies it
    .resize({
      height: 960,
      width: keepAspectRatio? undefined : 960,
      fit: "cover",
      withoutEnlargement: true // Don't enlarge smaller images
    })
    .toFormat(ext as keyof sharp.FormatEnum, { quality: 85 })
    .toBuffer()
  );

  return optimizedImage
}

export default optimizeImage;