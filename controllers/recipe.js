import Recipes from '../models/recipe.model.js';
import multer from 'multer';

const storage = multer.diskStorage({
  destination: function (_, __, cb) {
    cb(null, './public/images');
  },
  filename: function (_, file, cb) {
    const filename = Date.now() + '-' + file.fieldname;
    cb(null, filename);
  }
});

const upload = multer({ storage: storage });

const getRecipes = async (_, res) => {
  const recipes = await Recipes.find();
  return res.json({recipes});
};
const getRecipe = async (req, res) => {
  const recipe = await Recipes.findById(req.params.id);
  return res.json(recipe);
};

const addRecipe = async (req, res) => {
  console.log(req.user);
  try {
    const { title, ingredients, instructions, time } = req.body;
    if (!title || !ingredients || !instructions) {
      return res.status(400).json({ message: "Required fields can`t be empty" });
    }

    const newRecipe = await Recipes.create({
      title,
      ingredients: Array.isArray(ingredients) ? ingredients : ingredients.split(','),
      instructions,
      time,
      coverImage: req.file?.filename || null,
      createdBy: req.user.id
    });
    res.status(201).json({ message: "Recipe added successfully" });
    res.json(newRecipe);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
const editRecipe = async (req, res) => {
  const { title, ingredients, instructions, time } = req.body;
  let recipe = await Recipes.findById(req.params.id);
  try {
    if (recipe) {
      let coverImage =req.file?.filename ? req.file.filename : recipe.coverImage;
      await Recipes.findByIdAndUpdate(req.params.id, {...req.body,coverImage},{ new: true });
      res.json({ title, ingredients, instructions, time });
    }
  } catch (err) {
    return res.status(404).json({ message: err });
  }
};
const deleteRecipe = async(req, res) => {
    try{
      await Recipes.deleteOne({_id:req.params.id})
      res.json({status:"ok"})
    }
    catch(err){
      return res.status(404).json({ message: "error" })
    }
};

export { getRecipes, getRecipe, addRecipe, editRecipe, deleteRecipe, upload };