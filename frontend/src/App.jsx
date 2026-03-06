import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import ShortUrls from './pages/ShortUrls';
import ShortUrlInfo from './pages/ShortUrlInfo';
import About from './pages/About';
import NotFound from './pages/NotFound';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<ShortUrls />} />
            <Route path="/login" element={<Login />} />
            <Route path="/urls/:id" element={<ShortUrlInfo />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;
