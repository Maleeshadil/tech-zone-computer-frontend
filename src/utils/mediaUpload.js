import { createClient } from "@supabase/supabase-js";
import { processProductImage } from "./productImageProcessor.js";

let url = "https://docihdeyuxlnstyuighr.supabase.co";
let key =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRvY2loZGV5dXhsbnN0eXVpZ2hyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA4MjgyMTAsImV4cCI6MjA5NjQwNDIxMH0.ACoONsI8a2h4E9NUt_VinYJLyqYZKtdBQOdMXc0ksBg";
const supabase = createClient(url, key);

/**
 * Uploads an image to Supabase Storage.
 * When `options.standardize` is true (default for product images), runs
 * Image Standardization (800x600 4:3) & Optimization (WebP compression) first.
 */
export default async function mediaUpload(file, options = {}) {
  if (!file) throw new Error("No file selected");

  let fileToUpload = file;
  if (options.standardize) {
    const processed = await processProductImage(file, options);
    fileToUpload = processed.file;
  }

  const sanitizedName = fileToUpload.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const fileName = `${Date.now()}_${sanitizedName}`;

  const { error } = await supabase.storage
    .from("products")
    .upload(fileName, fileToUpload, {
      contentType: fileToUpload.type || undefined,
      cacheControl: "31536000",
    });

  if (error) {
    throw error;
  }

  const { data } = supabase.storage.from("products").getPublicUrl(fileName);

  return data.publicUrl;
}
