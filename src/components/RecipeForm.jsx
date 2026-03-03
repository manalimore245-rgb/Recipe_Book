import { useState } from "react";
import { useDispatch } from "react-redux";
import { addRecipe } from "../redux/actions/recipeActions";
import { useNavigate } from "react-router-dom";

export default function RecipeForm() {
    const [recipe, setRecipe] = useState({
        title: "",
        ingredients: "",
        category: "",
        date: new Date().toISOString().split("T")[0]
    });

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = e => {
        e.preventDefault();
        if (!recipe.title || !recipe.ingredients) {
            alert("Title and Ingredients required!");
            return;
        }

        dispatch(addRecipe(recipe));
        navigate("/");
    };

    return (
        <div className="container mt-5">
            <div className="card card-custom p-4">
                <h3>Add New Recipe</h3>

                <form onSubmit={handleSubmit}>
                    <input
                        className="form-control my-2"
                        placeholder="Title"
                        onChange={e => setRecipe({ ...recipe, title: e.target.value })}
                    />

                    <textarea
                        className="form-control my-2"
                        placeholder="Ingredients"
                        onChange={e => setRecipe({ ...recipe, ingredients: e.target.value })}
                    />

                    <input
                        className="form-control my-2"
                        placeholder="Category"
                        onChange={e => setRecipe({ ...recipe, category: e.target.value })}
                    />

                    <button className="btn btn-custom mt-3">Add Recipe</button>
                </form>
            </div>
        </div>
    );
}