import { createClient } from "@supabase/supabase-js";

let url = "https://kpgnweuxetkwpjnzgbmi.supabase.co/rest/v1/";
let key =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtwZ253ZXV4ZXRrd3BqbnpnYm1pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc1MDUzNjYsImV4cCI6MjA5MzA4MTM2Nn0.EDUFzI1wORo0eAQjSe0zsLCgUf_lBDrlxGprAzMDNK4";
const supabase = createClient(url, key);

export default async function mediaUpload(file) {
  if (!file) throw new Error("No file selected");

  const fileName = `${Date.now()}_${file.name}`;

  const { error } = await supabase.storage
    .from("images")
    .upload(fileName, file);

  if (error) {
    throw error;
  }

  const { data } = supabase.storage.from("images").getPublicUrl(fileName);

  return data.publicUrl;
}
