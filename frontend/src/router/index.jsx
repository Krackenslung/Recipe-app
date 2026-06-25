import { createBrowserRouter } from 'react-router-dom';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import OAuthCallback from '../pages/auth/OAuthCallback';
import MainLayout from '../components/layout/MainLayout';
import Home from '../pages/app/Home';
import Generate from '../pages/app/Generate';
import History from '../pages/app/History';
import Settings from '../pages/app/Settings';

const router = createBrowserRouter([
    { path: '/login', element: <Login /> },
    { path: '/register', element: <Register /> },
    { path: '/auth/callback', element: <OAuthCallback /> },
    {
        element: <MainLayout />,
        children: [
            { path: '/', element: <Home /> },
            { path: '/generate', element: <Generate /> },
            { path: '/history', element: <History /> },
            { path: '/settings', element: <Settings /> },
        ],
    },
]);

export default router;
