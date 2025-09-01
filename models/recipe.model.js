import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true
    },
    ingredients:{
        type: Array,
        required: true
    },
    instructions:{
        type: String,
        required: true
    },
    time:{
        type: String,
        required: true
    },
    coverImage:{
        type: String,
        required: true
    },
    createdBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }

},{timestamps: true});

export default mongoose.model("Recipes", recipeSchema);