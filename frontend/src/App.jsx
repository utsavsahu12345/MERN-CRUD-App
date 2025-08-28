import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Create from "./Create";
import Read from "./Read";
import Navbar from "./Navbar";
import Update from "./Update"; // Don't forget to create this file too

const App = () => {
  const [postCount, setPostCount] = useState(0); // Post counter state

  return (
    <Router>
      <Navbar postCount={postCount} />
      <Routes>
        <Route path="/" element={<Create />} />
        <Route path="/all-post" element={<Read setPostCount={setPostCount} />} />
        <Route path="/edit/:id" element={<Update />} />
      </Routes>
    </Router>
  );
};

export default App;
