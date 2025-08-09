import express from "express";
import { config } from "dotenv";
import cors from "cors";
import  swaggerUI from "swagger-ui-express"
import { DatabaseConnection } from "./connections/databaseConnection.js";
import swaggerDocs from "./connections/swaggerConnection.js";
import rootRouter from "./routes/RootRoutes.js";

config();

const app = express();

app.use(express.json())
app.use(cors());

app.use('/uploads', express.static('uploads'));

app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerDocs));

app.use(`/api/${process.env.API_VERSION}`,rootRouter)


DatabaseConnection.DbConnection().then((response) => {
  console.log(response);
  app.listen(process.env.PORT, () => {
    console.log("Server started");
  });
}).catch((error)=>{
    console.log(error)
});
