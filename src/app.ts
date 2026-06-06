import express, {type Application,type Request,type Response} from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import router from "./routes/routes.js";
import notFound from "./middlewares/notFound.js";
import globalError from "./middlewares/globalError.js";
import path from "path";
// swagger
import swaggerUi from "swagger-ui-express";
// import openapiDocument from "../src/openapi/openapi.json";
import openapiDocument from "../src/openapi/openapi.json";

// creating app
const app: Application = express();

// global middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// server health check
app.get("/", (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: "Server is running."
    });
});

// routes
app.use('/api/v1', router);

// swagger endpoint
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(openapiDocument)
);

// image upload (locally)
app.use(
    "/uploads",

    express.static(
        path.join(
            process.cwd(),
            "public/uploads"
        )
    )
);

// Not found route
app.use(notFound);

// global error handler
app.use(globalError);

export default app;