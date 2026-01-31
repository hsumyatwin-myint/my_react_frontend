import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Items from "./components/Items.jsx";
import ItemDetail from "./components/ItemDetail.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/items" />} />
        <Route path="/items" element={<Items />} />
        <Route path="/items/new" element={<ItemDetail />} />
        <Route path="/items/:id" element={<ItemDetail />} />
      </Routes>
    </BrowserRouter>
  );
}