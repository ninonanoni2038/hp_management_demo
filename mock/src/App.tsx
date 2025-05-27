import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import ColorPaletteViewer from './pages/ColorPaletteViewer';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* ColorPaletteViewerはレイアウトなしで表示 */}
        <Route path="/dev/colors" element={<ColorPaletteViewer />} />
        
        {/* ホームページのみ表示 */}
        <Route path="/*" element={
          <MainLayout>
            <div style={{
              padding: '32px',
              textAlign: 'center',
              color: '#2F2F2F',
              fontSize: '18px'
            }}>
              ホーム（準備中）
            </div>
          </MainLayout>
        } />
      </Routes>
    </Router>
  );
}

export default App;