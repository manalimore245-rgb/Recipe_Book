import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { LogIn, LogOut, BookOpen, PlusCircle } from "lucide-react";

export default function Navbar() {
    const dispatch = useDispatch();
    const { isAuthenticated } = useSelector(state => state.auth);

    return (
        <nav className="navbar navbar-custom p-3">
            <div className="container d-flex justify-content-between">

                <Link className="navbar-brand text-white" to="/">
                    <BookOpen size={20} /> Recipe Book
                </Link>

                <div>

                    {isAuthenticated && (
                        <>
                            <Link className="nav-link d-inline mx-3" to="/">
                                Recipes
                            </Link>

                            <Link className="nav-link d-inline mx-3" to="/add">
                                <PlusCircle size={16} /> Add Recipe
                            </Link>

                            <button
                                className="btn btn-primary-custom"
                                onClick={() => dispatch({ type: "LOGOUT" })}
                            >
                                <LogOut size={16} /> Logout
                            </button>
                        </>
                    )}

                    {!isAuthenticated && (
                        <Link className="btn btn-primary-custom d-flex align-items-center gap-2" to="/login">
                            <LogIn size={16} /> Login
                        </Link>
                    )}

                </div>
            </div>
        </nav>
    );
}