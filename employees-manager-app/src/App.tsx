import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import EmpleadosPage from "./pages/EmpleadosPage";
import DepartamentosPage from "./pages/DepartamentosPage";

import "./styles/app.css";

function App() {
  return (
    <BrowserRouter>

      <nav>

        <Link to="/">
          Empleados
        </Link>

        <Link to="/departamentos">
          Departamentos
        </Link>

      </nav>

      <Routes>
        <Route path="/" element={<EmpleadosPage />} />
        <Route path="/departamentos" element={<DepartamentosPage />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;