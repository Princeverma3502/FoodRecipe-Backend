import express from "express";
import { getRecipes, getRecipe, addRecipe, editRecipe, deleteRecipe, upload } from "../controllers/recipe.js";
import verifyToken from "../middleware/auth.js";
const router = express.Router();

router.get("/", getRecipes); // Get all recipes
router.get("/:id", getRecipe); // Get a specific recipe by ID
router.post("/", upload.single('image'), verifyToken ,addRecipe); // Add a new recipe
router.put("/:id", upload.single('image'), editRecipe); // Update a recipe by ID
router.delete("/:id", deleteRecipe); // Delete a recipe by ID
export default router;