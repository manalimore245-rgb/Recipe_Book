import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRecipes } from "../redux/actions/recipeActions";
import RecipeDetails from "./RecipeDetails";

export default function RecipeList() {
    const dispatch = useDispatch();
    const { recipes } = useSelector(state => state.recipes);

    const [sortOption, setSortOption] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All");

    useEffect(() => {
        dispatch(fetchRecipes());
    }, []);

    let filtered = [...recipes];

    if (categoryFilter !== "All") {
        filtered = filtered.filter(r => r.category === categoryFilter);
    }

    if (sortOption === "name") {
        filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    if (sortOption === "date") {
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    return (
        <div className="container mt-5">
            <h3>Recipe List</h3>

            <div className="row mb-3">
                <div className="col-md-4">
                    <select className="form-control"
                        onChange={e => setSortOption(e.target.value)}>
                        <option value="">Sort By</option>
                        <option value="name">Name</option>
                        <option value="date">Date</option>
                    </select>
                </div>

                <div className="col-md-4">
                    <select className="form-control"
                        onChange={e => setCategoryFilter(e.target.value)}>
                        <option value="All">All Categories</option>
                        <option value="Italian">Italian</option>
                        <option value="Indian">Indian</option>
                    </select>
                </div>
            </div>

            <div className="row">
                {filtered.map(recipe => (
                    <RecipeDetails key={recipe.id} recipe={recipe} />
                ))}
            </div>
        </div>
    );
}