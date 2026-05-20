import { Course } from "@/types/course.types";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3";

export function getCourseHtml(course: Course, isDarkMode: boolean) {
  const bg = isDarkMode ? "#000000" : "#f8fafc";
  const card = isDarkMode ? "#18181b" : "#ffffff";
  const text = isDarkMode ? "#ffffff" : "#111827";
  const subText = isDarkMode ? "#a1a1aa" : "#4b5563";

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <style>
          body {
            margin: 0;
            padding: 24px;
            font-family: -apple-system, BlinkMacSystemFont, sans-serif;
            background: ${bg};
            color: ${text};
          }

          .card {
            background: ${card};
            border-radius: 24px;
            padding: 20px;
          }

          img {
            width: 100%;
            height: 280px;
            object-fit: cover;
            border-radius: 20px;
            background: #e5e7eb;
          }

          h1 {
            font-size: 32px;
            margin: 24px 0 12px;
            color: ${text};
          }

          p {
            font-size: 17px;
            line-height: 1.5;
            color: ${subText};
          }

          b {
            color: ${text};
          }

          button {
            width: 100%;
            padding: 16px;
            margin-top: 24px;
            border-radius: 14px;
            border: none;
            background: ${isDarkMode ? "#2563eb" : "#000000"};
            color: white;
            font-weight: 700;
            font-size: 16px;
          }
        </style>
      </head>

      <body>
        <div class="card">
          <img
            src="${course.thumbnail}"
            onerror="this.onerror=null; this.src='${FALLBACK_IMAGE}';"
          />

          <h1>${course.title}</h1>
          <p>${course.description}</p>
          <p><b>Instructor:</b> ${course.instructorName}</p>

          <button onclick="window.ReactNativeWebView.postMessage('completed')">
            Mark Lesson Completed
          </button>
        </div>
      </body>
    </html>
  `;
}