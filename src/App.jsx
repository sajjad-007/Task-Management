import { Button } from '@/components/ui/button';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Signup from './pages/Auth/Signup';
import Login from './pages/Auth/Login';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        {/* <Route path="/signup" element={<Login />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
