import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import RecipeList from "./components/RecipeList";
import RecipeForm from "./components/RecipeForm";
import PrivateRoute from "./components/PrivateRoute";
import Login from "./pages/login";

export default function App() {
  const { isAuthenticated } = useSelector(state => state.auth);

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <PrivateRoute>
              <RecipeList />
            </PrivateRoute>
          }
        />

        <Route
          path="/add"
          element={
            <PrivateRoute>
              <RecipeForm />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}