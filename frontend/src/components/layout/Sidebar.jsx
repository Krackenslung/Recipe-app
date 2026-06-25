import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

function Sidebar() {
    const { user } = useAuth();

    return (
        <div className="sidebar">
            <nav className="sidebar-nav">
                <NavLink to="/" end className="nav-link">
                    <i className="fas fa-home" /> Home
                </NavLink>
                <NavLink to="/generate" className="nav-link">
                    <i className="fas fa-magic" /> Generate Recipe
                </NavLink>
                <NavLink to="/history" className="nav-link">
                    <i className="fas fa-history" /> History
                </NavLink>
                {user && (
                    <NavLink to="/settings" className="nav-link">
                        <i className="fas fa-cog" /> Settings
                    </NavLink>
                )}
            </nav>
        </div>
    );
}

export default Sidebar;
