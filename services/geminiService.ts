import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { BookReviewData } from "../types";

// Initialize Gemini Client
// Note: In a real Cloud Function environment, this would be server-side.
// Here we implement the logic client-side for the SPA demo.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Converts a File object to a Base64 string suitable for Gemini API.
 */
const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64Data = reader.result as string;
      // Remove the Data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64Content = base64Data.split(',')[1];
      resolve({
        inlineData: {
          data: base64Content,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

/**
 * Generates a Vietnamese book review based on the book cover image.
 */
export const generateBookReview = async (imageFile: File): Promise<BookReviewData> => {
  try {
    const imagePart = await fileToGenerativePart(imageFile);

    const prompt = `
      Đóng vai một nhà phê bình sách (Book Reviewer) nổi tiếng, có giọng văn cảm xúc, sâu sắc và thu hút (viral style).
      
      Nhiệm vụ của bạn là xem hình ảnh bìa sách và viết một bài review hoàn chỉnh bằng Tiếng Việt.
      Hãy tự nhận diện tên sách và tác giả từ ảnh. Nếu ảnh mờ hoặc không rõ, hãy cố gắng suy luận dựa trên các chi tiết hình ảnh hoặc đưa ra bài viết chung về chủ đề mà bìa sách gợi ý.

      Bài viết cần có cấu trúc JSON chính xác như sau (không dùng markdown block cho JSON, chỉ trả về JSON thuần):
      {
        "title": "Tiêu đề bài review (6-12 từ, giật tít, gây tò mò)",
        "hook": "Đoạn mở đầu (1-2 câu) cực kỳ thu hút để níu chân người đọc.",
        "summary": "Tóm tắt nội dung chính hoặc chủ đề của sách (ngắn gọn, súc tích).",
        "analysis": "Phân tích, cảm nhận cá nhân, đánh giá về văn phong, cảm xúc mà sách mang lại.",
        "message": "Bài học đắt giá hoặc thông điệp nhân văn rút ra từ sách.",
        "audience": "Gợi ý đối tượng phù hợp nên đọc cuốn này + Đánh giá thang điểm (x/10).",
        "hashtags": ["#tag1", "#tag2", "#tag3"]
      }

      Lưu ý về giọng văn:
      - Gần gũi, khơi gợi tình yêu đọc sách.
      - Tránh văn mẫu cứng nhắc.
      - Sử dụng ngôn từ giàu hình ảnh và cảm xúc.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [imagePart, { text: prompt }]
      },
      config: {
        responseMimeType: 'application/json'
      }
    });

    const textResponse = response.text;
    
    if (!textResponse) {
      throw new Error("Không nhận được phản hồi từ Gemini.");
    }

    try {
      const parsedData = JSON.parse(textResponse);
      return {
        ...parsedData,
        rawContent: textResponse
      };
    } catch (e) {
      console.error("JSON Parse Error:", e);
      throw new Error("Lỗi định dạng dữ liệu từ AI.");
    }

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};