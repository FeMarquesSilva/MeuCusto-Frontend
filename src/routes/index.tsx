import { BrowserRouter, Route, Routes } from "react-router-dom";

import Login from "../pages/Login";
import Registro from "../pages/Registro";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/registro" element={<Registro />} />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;