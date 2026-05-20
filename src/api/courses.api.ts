import { apiClient, requestWithRetry } from "@/api/client";
import { mapCourse } from "@/utils/courseMapper";
import { Course } from "@/types/course.types";

function extractItems(responseData: any): any[] {
  const data = responseData?.data;

  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data)) return data;
  if (Array.isArray(responseData?.data?.docs)) return responseData.data.docs;
  if (Array.isArray(responseData?.data?.products)) return responseData.data.products;
  if (Array.isArray(responseData?.data?.users)) return responseData.data.users;

  return [];
}

export async function getCourses(): Promise<Course[]> {
  const [productsRes, usersRes] = await Promise.all([
    requestWithRetry(() =>
      apiClient.get("/public/randomproducts", {
        params: { page: 1, limit: 30 },
      })
    ),
    requestWithRetry(() =>
      apiClient.get("/public/randomusers", {
        params: { page: 1, limit: 30 },
      })
    ),
  ]);

  const products = extractItems(productsRes.data);
  const users = extractItems(usersRes.data);

  return products.map((product, index) =>
    mapCourse(product, users[index % users.length] ?? {})
  );
}