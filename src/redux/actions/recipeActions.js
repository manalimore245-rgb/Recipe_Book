import axios from "axios";

const API = "http://localhost:5000/recipes";

export const fetchRecipes = () => async dispatch => {
    const res = await axios.get(API);
    dispatch({ type: "SET_RECIPES", payload: res.data });
};

export const addRecipe = recipe => async dispatch => {
    const res = await axios.post(API, recipe);
    dispatch({ type: "ADD_RECIPE", payload: res.data });
};

export const updateRecipe = recipe => async dispatch => {
    const res = await axios.put(`${API}/${recipe.id}`, recipe);
    dispatch({ type: "UPDATE_RECIPE", payload: res.data });
};

export const deleteRecipe = id => async dispatch => {
    await axios.delete(`${API}/${id}`);
    dispatch({ type: "DELETE_RECIPE", payload: id });
};