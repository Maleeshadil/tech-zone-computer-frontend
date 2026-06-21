import { createClient } from "@supabase/supabase-js";

let url = "https://docihdeyuxlnstyuighr.supabase.co";
let key =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRvY2loZGV5dXhsbnN0eXVpZ2hyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA4MjgyMTAsImV4cCI6MjA5NjQwNDIxMH0.ACoONsI8a2h4E9NUt_VinYJLyqYZKtdBQOdMXc0ksBg";
const supabase = createClient(url, key);

export default async function mediaUpload(file) {
  if (!file) throw new Error("No file selected");

  const fileName = `${Date.now()}_${file.name}`;

  const { error } = await supabase.storage
    .from("products")
    .upload(fileName, file);

  if (error) {
    throw error;
  }

  const { data } = supabase.storage.from("products").getPublicUrl(fileName);

  return data.publicUrl;
}
