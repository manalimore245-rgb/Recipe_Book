const initialState = {
    recipes: []
};

export default function recipeReducer(state = initialState, action) {
    switch (action.type) {
        case "SET_RECIPES":
            return { ...state, recipes: action.payload };

        case "ADD_RECIPE":
            return { ...state, recipes: [...state.recipes, action.payload] };

        case "UPDATE_RECIPE":
            return {
                ...state,
                recipes: state.recipes.map(r =>
                    r.id === action.payload.id ? action.payload : r
                )
            };

        case "DELETE_RECIPE":
            return {
                ...state,
                recipes: state.recipes.filter(r => r.id !== action.payload)
            };

        default:
            return state;
    }
}