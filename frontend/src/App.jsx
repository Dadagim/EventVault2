import {BrowserRouter} from 'react-router-dom';
import NavBar from './components/layout/NavBar.jsx';
import AppRoutes from './routes/AppRoutes.jsx';

export default function App() {
    return (
        <BrowserRouter>
            <NavBar />
            <AppRoutes />
        </BrowserRouter>
    );
}