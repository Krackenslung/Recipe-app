import { useAuth } from '../../hooks/useAuth';
import { useLogout } from '../../hooks/useLogout';
import logo from '../../assets/recipes_powered_by_gemini_logo.png';

function Header() {
    const { user } = useAuth();
    const handleLogout = useLogout();

    return (
        <>
            <div className="header-logo">
                <img src={logo} alt="Recipes powered by Gemini" />
            </div>

            <div className="header-user">
                <i className="fas fa-user-circle fs-5 text-secondary" />
                {user ? (
                    <>
                        <span>{user.name}</span>
                        <button className="btn btn-sm btn-outline-danger" onClick={handleLogout}>
                            Sign Out
                        </button>
                    </>
                ) : (
                    <a href="/login" className="nav-link text-dark">Sign In</a>
                )}
            </div>
        </>
    );
}

export default Header;
