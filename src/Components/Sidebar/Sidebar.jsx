import "./Sidebar.css";
import Logo from "../Logo/Logo";
import { 
  ChartColumnBig, 
  LayoutDashboard, 
  MessageCircle, 
  MonitorDot, 
  ScrollText, 
  Wallet, 
  Settings, 
  HandHelping, 
  SunMoon 
} from "lucide-react";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode"; // ✅ correct import for Vite

const Sidebar = ({ open }) => {
    const storageKey = "theme";
    const [activeDark, setActiveDark] = useState(
        JSON.parse(localStorage.getItem(storageKey))
    );

    const roles = {
        ADMIN: "admin",
        VIEWER: "viewer"
    };

    const [userRole, setUserRole] = useState(null);
    const [userName, setUserName] = useState("Guest");

    // 🔑 Decode JWT to get role and name
    useEffect(() => {
        const token = localStorage.getItem("authToken"); // backend should set this
        if (token) {
            try {
                const decoded = jwtDecode(token);
                setUserRole(decoded.role || roles.VIEWER);
                setUserName(decoded.name || "User");
            } catch (error) {
                console.error("Invalid token:", error);
                setUserRole(roles.VIEWER);
            }
        } else {
            setUserRole(roles.VIEWER);
        }
    }, []);

    // 🌗 Theme toggle
    useEffect(() => {
        if (activeDark) {
            document.firstElementChild.setAttribute("data-theme", "dark");
            localStorage.setItem(storageKey, JSON.stringify(true));
        } else {
            document.firstElementChild.setAttribute("data-theme", "light");
            localStorage.setItem(storageKey, JSON.stringify(false));
        }
    }, [activeDark]);

    return (
        <aside className={`sidebar ${open && "open"}`}>
            <Logo />
            <div className="tabs">
                {/* Common Tabs */}
                <div className="tab active">
                    <a href="#" className="item">
                        <LayoutDashboard />
                        <h3>Dashboard</h3>
                    </a>
                </div>

                <div className="tab">
                    <a href="#" className="item">
                        <MessageCircle />
                        <h3>Messages</h3>
                        <div className="count">9+</div>
                    </a>
                </div>

                <div className="tab">
                    <a href="#" className="item">
                        <Wallet />
                        <h3>Wallet</h3>
                    </a>
                </div>

                <div className="tab">
                    <a href="#" className="item">
                        <ChartColumnBig />
                        <h3>Analytics</h3>
                    </a>
                </div>

                {/* Admin-only Tabs */}
                {userRole === roles.ADMIN && (
                    <>
                        <div className="tab admin-only">
                            <a href="#" className="item">
                                <ScrollText />
                                <h3>Invoices</h3>
                            </a>
                        </div>

                        <div className="tab admin-only">
                            <a href="#" className="item">
                                <Settings />
                                <h3>Settings</h3>
                            </a>
                        </div>
                    </>
                )}

                {/* Viewer-only Tabs */}
                {userRole === roles.VIEWER && (
                    <div className="tab viewer-only">
                        <a href="#" className="item">
                            <MonitorDot />
                            <h3>My Activity</h3>
                        </a>
                    </div>
                )}
            </div>

            <div className="bottom">
                <div className="item-tabs">
                    <div className="item-tab">
                        <HandHelping />
                        <h3>Get Help</h3>
                    </div>

                    <label className="item-tab">
                        <input 
                            type="checkbox"  
                            className="theme-checkbox" 
                            checked={activeDark} 
                            onChange={(event) => setActiveDark(event.target.checked)} 
                        />
                        <SunMoon />
                        <h3>Theme</h3>
                    </label>
                </div>

                <div className="user">
                    <div className="profile">
                        <img src="./src/assets/Ellipse259.png" alt="profile" />
                    </div>
                    <div className="details">
                        <h4 className="name">{userName}</h4>
                        <p className={`muted ${userRole}`}>
                          {userRole === roles.ADMIN ? "Admin" : "Viewer"}
                        </p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
