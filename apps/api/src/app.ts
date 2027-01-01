import express from "express";
import helmet from "helmet";
import { HttpError } from "./lib/http-error.js";
import { errorHandler } from "./middleware/error-handler.js";
import { requestContext } from "./middleware/request-context.js";
import { healthRouter } from "./routes/health.routes.js";

export const app = express();

app.disable("x-powered-by");
app.use(requestContext);
app.use(helmet());
app.use(express.json({ limit: "128kb" }));
app.use("/api/v1", healthRouter);
app.use((_request, _response, next) => {
  next(
    new HttpError(404, "NOT_FOUND", "The requested resource was not found."),
  );
});
app.use(errorHandler);
