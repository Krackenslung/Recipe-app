import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import './Layout.css';

function MainLayout() {
    return (
        <div className="app-layout">
            <div className="app-header">
                <Header />
            </div>
            <aside className="app-sidebar">
                <Sidebar />
            </aside>
            <main className="app-content">
                <Outlet />
            </main>
        </div>
    );
}

export default MainLayout;
