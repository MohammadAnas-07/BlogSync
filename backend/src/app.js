import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import compression from "compression";
import cookieParser from "cookie-parser";
import routes from "./routes/index.js"
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";
import ApiError from "./utils/ApiError.js";

const app = express();

// Security
app.use(helmet());

// Cross Origin
app.use(cors());

// Logging
app.use(morgan("dev"));

// Body Parser
app.use(express.json())
app.use(express.urlencoded({extended: true}));

// Cookies 
app.use(cookieParser());

// Compression
app.use(compression());

// API Routes
app.use("/api/v1",routes);

// 404 Handler
app.use((req, res, next) => {
    next(new ApiError(404, "Route not found"));
});

// 404 Middleware
app.use(notFound)

// Global Error Handler (Always Last)
app.use(errorHandler);

export default app;