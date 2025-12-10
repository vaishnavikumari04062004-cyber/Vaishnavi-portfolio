import type { VercelRequest, VercelResponse } from "@vercel/node";

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  if (req.method !== "GET") {
    res.status(405).json({ 
      success: false, 
      message: "Method not allowed" 
    });
    return;
  }

  res.json({
    name: "Vaishanvi Kumari",
    title: "Full Stack Developer",
    available: true,
  });
}

