import apiResponse from "../utils/apiResponse.js";

export const healthCheck = (req, res) => {
  return apiResponse({
    res,
    statusCode: 200,
    message: "API is running",
    data: {
        status: "healthy",
    }
})
}