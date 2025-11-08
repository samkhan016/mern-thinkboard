import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
  try {
    // Apply rate limiting to the ip address of the requester
    const ipAddress = req.ip;
    const { success } = await ratelimit.limit(ipAddress); // 100 requests per 60 seconds
    if (!success) {
      return res
        .status(429) // Too Many Requests
        .json({ message: "Too many requests. Please try again later." });
    }
    next();
  } catch (error) {
    console.error("Ratelimiter error:", error);
    next(error);
  }
};

export default rateLimiter;
