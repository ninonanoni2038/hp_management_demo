import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import ColorPaletteViewer from './pages/ColorPaletteViewer';
import Home from './pages/Home';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* ColorPaletteViewerはレイアウトなしで表示 */}
        <Route path="/dev/colors" element={<ColorPaletteViewer />} />
        
        {/* ホームページ */}
        <Route path="/*" element={
          <MainLayout>
            <Home />
          </MainLayout>
        } />
      </Routes>
    </Router>
  );
}

export default App;