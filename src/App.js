import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { UserProvider } from './contexts/UserContext';
import { FavoritesProvider } from './contexts/FavoritesContext';
import Header from './components/Header';
import Breadcrumb from './components/Breadcrumb';
import Landing from './pages/Landing';
import Home from './pages/Home';
import About from './pages/About';
import Admission from './pages/Admission';
import CareerBank from './pages/CareerBank';
import Bookmarks from './pages/Bookmarks';
import Contact from './pages/Contact';
import Feedback from './pages/Feedback';
import Multimedia from './pages/Multimedia';
import Quiz from './pages/Quiz';
import Resources from './pages/Resources';
import Stories from './pages/Stories';
import CourseDetail from './pages/CourseDetail';
import CourseTest from './pages/CourseTest';
import BackToTop from './components/BackToTop';


function App() {
  return (
    <UserProvider>
      <FavoritesProvider>
        <Router>
          <Header />
          <Navbar />

          <main>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/home" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/admission" element={<Admission />} />
              <Route path="/admission/:section" element={<Admission />} />
              <Route path="/career-bank" element={<CareerBank />} />
              <Route path="/bookmarks" element={<Bookmarks />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/feedback" element={<Feedback />} />
              <Route path="/multimedia" element={<Multimedia />} />
              <Route path="/quiz" element={<Quiz />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/stories" element={<Stories />} />
              <Route path="/course/:courseId" element={<CourseDetail />} />
              <Route path="/course-test" element={<CourseTest />} />
            </Routes>
          </main>
          <Footer />
          <BackToTop />
        </Router>
      </FavoritesProvider>
    </UserProvider>
  );
}

export default App;
