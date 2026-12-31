export async function uploadToImgbb(file: File): Promise<string> {
  const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
  if (!apiKey) {
    throw new Error("NEXT_PUBLIC_IMGBB_API_KEY is not configured.");
  }

  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(
    `https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      body: formData,
    },
  );

  const json = await res.json();
  const url: string | undefined = json?.data?.display_url || json?.data?.url;

  if (!res.ok || !json?.success || !url) {
    throw new Error(json?.error?.message || "Failed to upload image to imgbb.");
  }

  return url;
}
