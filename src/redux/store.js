import { createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import recipeReducer from "./reducers/recipeReducer";
import authReducer from "./reducers/authReducer";

const rootReducer = combineReducers({
    recipes: recipeReducer,
    auth: authReducer
});

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;