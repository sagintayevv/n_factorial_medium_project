import { BrowserRouter, Routes, Route } from "react-router-dom";
import Post from "./pages/PostsPage";
import PostPage from "./pages/PostPage";
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Post />} />
        <Route path="/post/:id" element={<PostPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;