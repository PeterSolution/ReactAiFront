import { Routes, Route } from 'react-router-dom';
import Dashboard from './Dashboard/Dashboard';
import LoginPage from './Login/LoginPage';

function App() {
    return (
        <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
    );
}

export default App;