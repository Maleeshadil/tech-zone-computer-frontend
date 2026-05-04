import { createClient } from "@supabase/supabase-js";

let url = "https://kpgnweuxetkwpjnzgbmi.supabase.co/rest/v1/";
let key =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtwZ253ZXV4ZXRrd3BqbnpnYm1pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc1MDUzNjYsImV4cCI6MjA5MzA4MTM2Nn0.EDUFzI1wORo0eAQjSe0zsLCgUf_lBDrlxGprAzMDNK4";
const supabase = createClient(url, key);

export default function uploadMedia(file) {
	return new Promise((resolve, reject) => {
		if (file == null) {
			reject("No file selected");
		} else {
			const timeStamp = new Date().getTime();
			const fileName = timeStamp + "_" + file.name;

			supabase.storage
				.from("images").upload(fileName, file, {
					upsert: false,
					cacheControl: "3600",
				}).then(() => {

					const publicUrl = supabase.storage
						.from("images")
						.getPublicUrl(fileName).data.publicUrl;

					resolve(publicUrl);
				})
				.catch((error) => {
					reject(error);
				});
		}
	});
}
