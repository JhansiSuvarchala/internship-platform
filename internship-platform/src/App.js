// App.js
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import RegisterLogin from './RegisterLogin';
import Internships from './Internships'; 
import ImagePage from './ImagePage'; 
import Skills from './Skills';
import Certificate from './Certificate'; 
import Jobs from './Jobs'; 
import Resume from './Resume';

import { useState, useEffect } from 'react';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem('isLoggedIn');
    setIsLoggedIn(!!user); 
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
    navigate('/login');
  };

  return (
    <div>
      <Routes>
        <Route
          path="/"
          element={
            isLoggedIn ? <Navigate to="/image" replace /> : <Navigate to="/login" replace />
          }
        />
        <Route path="/login" element={<RegisterLogin setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/image" element={<ImagePage onLogout={handleLogout} />} /> {/* Pass handleLogout */}
        <Route path="/internships" element={isLoggedIn ? <Internships /> : <Navigate to="/login" replace />} />
        <Route path="/skills" element={isLoggedIn ? <Skills /> : <Navigate to="/login" replace />} />
        <Route path="/resume" element={isLoggedIn ? <Resume /> : <Navigate to="/login" replace />} />
        <Route path="/certificate" element={isLoggedIn ? <Certificate /> : <Navigate to="/login" replace />} />
        <Route path="/jobs" element={isLoggedIn ? <Jobs /> : <Navigate to="/login" replace />} />

      </Routes>
    </div>
  );
}

export default App;
