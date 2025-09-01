import express from "express";
import "dotenv/config";
import connectDb from "./config/connectionDB.js";
import cors from "cors";


const app = express();
const PORT = process.env.PORT || 3000;
connectDb();

app.use(express.json());
app.use(cors());
app.use(express.static("public"));


import router from "./routes/user.js";
import recipeRoutes from "./routes/recipe.js";
app.use("/", router);
app.use("/recipe", recipeRoutes);


app.listen(PORT, (err) => {
    if (err) {
        console.error("Error starting server:", err);
        return;
    }
    console.log(`app is listening on port ${PORT}`);
});