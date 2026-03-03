const userFromStorage = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;

const initialState = {
    user: userFromStorage,
    isAuthenticated: userFromStorage ? true : false
};

export default function authReducer(state = initialState, action) {
    switch (action.type) {
        case "LOGIN":
            localStorage.setItem("user", JSON.stringify(action.payload));
            return {
                user: action.payload,
                isAuthenticated: true
            };

        case "LOGOUT":
            localStorage.removeItem("user");
            return {
                user: null,
                isAuthenticated: false
            };

        default:
            return state;
    }
}