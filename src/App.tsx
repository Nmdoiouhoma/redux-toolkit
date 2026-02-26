import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MyAppNav from "./components/NavLink";
import Home from "./pages/Home";

function App() {
  return (
    <Router>
      <div className="App">
        <h1>Redux Toolkit Example</h1>
        <MyAppNav />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;