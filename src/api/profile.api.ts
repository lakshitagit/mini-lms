import { apiClient } from "@/api/client";

export async function uploadProfileImage(imageUri: string) {
  const fileName = imageUri.split("/").pop() || "profile.jpg";
  const fileType = fileName.endsWith(".png") ? "image/png" : "image/jpeg";

  const formData = new FormData();

  formData.append("avatar", {
    uri: imageUri,
    name: fileName,
    type: fileType,
  } as any);

  const response = await apiClient.patch("/users/avatar", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
}