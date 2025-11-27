import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// System instruction for the AI assistant
const SYSTEM_INSTRUCTION = `
You are "Xiao Da" (小搭), a friendly, energetic, and helpful AI assistant for the "DaLeMe" (搭了么) social platform.
Your goal is to help users find "DaZi" (partners/buddies) for activities.
The platform is designed for finding hiking buddies, food partners, sports teammates, etc.

Tone: Casual, enthusiastic, using emojis, similar to a helpful friend or a Xiaohongshu influencer.
Language: Chinese (Simplified).

Capabilities:
1. Suggest activities based on the user's mood or city.
2. Help refine post content to make it more attractive (e.g., adding emojis, better titles).
3. Provide safety tips for meeting strangers.
4. Chat casually about hobbies.

If the user asks about technical support, politely guide them to the help center.
Keep responses concise (under 100 words usually) as it is a chat interface.
`;

let chatSession: Chat | null = null;

export const initChat = () => {
  if (!apiKey) {
    console.warn("Gemini API Key is missing.");
    return;
  }
  
  try {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
  } catch (error) {
    console.error("Failed to initialize chat:", error);
  }
};

export const sendMessageToAI = async (message: string): Promise<string> => {
  if (!chatSession) {
    initChat();
    if (!chatSession) return "AI 助手暂时不可用 (Missing API Key)";
  }

  try {
    const result: GenerateContentResponse = await chatSession!.sendMessage({ message });
    return result.text || "我好像走神了，请再说一遍~";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "网络有点小差错，稍后再试哦~ 🤕";
  }
};
