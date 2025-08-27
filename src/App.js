import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Courses from "./components/Courses";
import PlacementCourses from "./components/PlacementCourses";
import SoftwareCourses from "./pages/SoftwareCourses";
import AccountingCourses from "./pages/AccountingCourses";
import DesignCourses from "./pages/DesignCourses";
import NetworkingCourses from "./pages/NetworkingCourses";
import PDISE from "./pages/PDISE";
import DISE from "./pages/DISE";
import DIDM from "./pages/DIDM";
import DRWD from "./pages/DRWD";
import PYTHON from "./pages/PYTHON";
import JAVA from "./pages/JAVA";
import C from "./pages/C";
import CC from "./pages/CC";
import DART from "./pages/Dart";
import JS from "./pages/JS";
import REACT from "./pages/REACT";

import "./App.css";

function App() {
console.log({
    Courses,
    PlacementCourses,
    SoftwareCourses,
    AccountingCourses,
    DesignCourses,
    NetworkingCourses,
    PDISE,
    DISE,
    DIDM,
    DRWD
  });


  return (
    <Router>
      <div className="app-container">
        <Header />




        <main className="main-content">
          <Routes>
            {/* Home Page */}
            <Route
              path="/"
              element={
                <>
                  <h1>Welcome</h1>
                  <p>
                    to Sinet Education, the leading ISO certified Educational
                    and Job training brand
                  </p>
                  <Courses />
                  <PlacementCourses />
                </>
              }
            />

            {/* Course Pages */}
            <Route path="/software-courses" element={<SoftwareCourses />} />
            <Route path="/accounting-courses" element={<AccountingCourses />} />
            <Route path="/networking-courses" element={<NetworkingCourses />} />
            <Route path="/design-courses" element={<DesignCourses />} />

            

            {/* Diploma Course routes */}
            <Route path="/pdise" element={<PDISE />} />
            <Route path="/dise" element={<DISE />} />
            <Route path="/didm" element={<DIDM />} />
            <Route path="/drwd" element={<DRWD />} />

          <Route path="/python" element={<PYTHON />} />
          <Route path="/java" element={<JAVA />} />
          <Route path="/c" element={<C />} />
          <Route path="/cc" element={<CC />} />
          <Route path="/dart" element={<DART />} />
          <Route path="/js" element={<JS />} />
          <Route path="/react" element={<REACT />} />

          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;




