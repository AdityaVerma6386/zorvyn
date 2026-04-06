const Logout = ({ onLogout }) => {
  const handleLogout = () => {
    localStorage.removeItem("authToken"); // clear JWT
    if (onLogout) onLogout(); // optional callback to reset state
    window.location.reload(); // refresh so Sidebar re-renders as Viewer
  };

  return (
    <button 
      onClick={handleLogout} 
      style={{ padding: "8px 12px", margin: "20px auto", display: "block" }}
    >
      Logout
    </button>
  );
};

export default Logout;
