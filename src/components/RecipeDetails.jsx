import { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteRecipe, updateRecipe } from "../redux/actions/recipeActions";
import { Edit3, Trash2, Save, X } from "lucide-react";

export default function RecipeDetails({ recipe }) {
    const dispatch = useDispatch();

    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState(recipe);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSave = () => {
        if (!formData.title || !formData.ingredients) {
            alert("Title and Ingredients required");
            return;
        }

        dispatch(updateRecipe(formData));
        setIsEditing(false);
    };

    return (
        <div className="col-md-4 mb-4">
            <div className="card card-custom p-4">

                {isEditing ? (
                    <>
                        <input
                            name="title"
                            className="form-control mb-2"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Recipe Title"
                        />

                        <textarea
                            name="ingredients"
                            className="form-control mb-2"
                            value={formData.ingredients}
                            onChange={handleChange}
                            placeholder="Ingredients"
                        />

                        <input
                            name="category"
                            className="form-control mb-2"
                            value={formData.category}
                            onChange={handleChange}
                            placeholder="Category"
                        />

                        <input
                            type="date"
                            name="date"
                            className="form-control mb-3"
                            value={formData.date}
                            onChange={handleChange}
                        />

                        <div className="d-flex gap-2">
                            <button
                                className="btn btn-primary-custom"
                                onClick={handleSave}
                            >
                                <Save size={16} className="me-1" />
                                Save
                            </button>

                            <button
                                className="btn btn-outline-secondary"
                                onClick={() => {
                                    setIsEditing(false);
                                    setFormData(recipe);
                                }}
                            >
                                <X size={16} className="me-1" />
                                Cancel
                            </button>
                        </div>
                    </>
                ) : (
                    <>
                        <h5 className="mb-2">{recipe.title}</h5>
                        <p><strong>Ingredients:</strong> {recipe.ingredients}</p>
                        <p><strong>Category:</strong> {recipe.category}</p>
                        <p><strong>Date:</strong> {recipe.date}</p>

                        <div className="d-flex gap-2 mt-3">
                            <button
                                className="btn btn-edit-custom"
                                onClick={() => setIsEditing(true)}
                            >
                                <Edit3 size={16} className="me-1" />
                                Edit
                            </button>

                            <button
                                className="btn btn-delete-custom"
                                onClick={() => dispatch(deleteRecipe(recipe.id))}
                            >
                                <Trash2 size={16} className="me-1" />
                                Delete
                            </button>
                        </div>
                    </>
                )}

            </div>
        </div>
    );
}