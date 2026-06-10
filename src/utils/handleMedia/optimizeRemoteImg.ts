import sharp from "sharp";
import fetch from 'node-fetch';

const optimizeRemoteImg = async (imgUrl: string, quality= 80, width = 1024)=> {
  const response = await fetch(imgUrl);
  if (!response.ok) {
      throw new Error(`Failed to fetch image: ${imgUrl} status: ${response.statusText}`);
  }
  const imageBuffer = await response.buffer();

  // Optimize the image using sharp
  const optimizedImage = await (
    sharp(imageBuffer, {sequentialRead: true})
      .resize({ width: width,  withoutEnlargement: true}) // Resize to a maximum width of 800 pixels (adjust as needed)
      .png({
        quality:  quality,
        compressionLevel: 7, // 0-9, lower faster but bigger files (default 9)
        adaptiveFiltering: false // faster processing
      }) // Set png quality
      .toBuffer()
    );
  return optimizedImage
}


export default optimizeRemoteImg