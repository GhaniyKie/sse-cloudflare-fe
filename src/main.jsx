import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import ItemList from "./ItemList.jsx";
import ItemDetail from "./ItemDetail.jsx";

const base = import.meta.env.BASE_URL || "/";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter basename={base}>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<ItemList />} />
          <Route path="items/:id" element={<ItemDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
