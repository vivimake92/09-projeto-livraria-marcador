import { BrowserRouter, Routes, Route } from "react-router";

import "./App.css";

import Layout from "./components/templates/Layout";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<h1>Livraria Marcador</h1>} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
