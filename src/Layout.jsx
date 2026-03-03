import { NavLink, Outlet } from "react-router-dom";
import './Layout.css'; // Import the new CSS file
const Layout = () => {
    return (
        <div className="layout-container">
            <nav className="navbar">
                <NavLink 
                    to="/" 
                    className={({ isActive }) => isActive ? 'nav-link active' : "nav-link"}
                >
                    <span>🏡</span>Home
                </NavLink>
                
                <NavLink 
                    to="/price-checker" 
                    className={({ isActive }) => isActive ? 'nav-link active' : "nav-link"}
                >
                    <span>💰</span>Price checker
                </NavLink>
            </nav>

            <main className="main-content">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
