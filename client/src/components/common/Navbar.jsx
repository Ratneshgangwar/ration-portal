import React from "react";

const Navbar = ({
  currentPage,
  setCurrentPage,
  isLoggedIn,
  user,
  onLogout,
}) => {
  const handleNavigation = (page) => {
    setCurrentPage(page);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo" onClick={() => handleNavigation("home")}>
          <i className="fas fa-hand-holding-heart"></i>
          <div>
            <h1>Annapurna</h1>
            <p>Smart Ration Distribution System</p>
          </div>
        </div>

        <div className="nav-links">
          <button
            className={currentPage === "home" ? "nav-btn active" : "nav-btn"}
            onClick={() => handleNavigation("home")}
          >
            <i className="fas fa-home"></i> Home
          </button>

          {isLoggedIn && user?.role === "beneficiary" && (
            <>
              <button
                className={
                  currentPage === "dashboard" ? "nav-btn active" : "nav-btn"
                }
                onClick={() => handleNavigation("dashboard")}
              >
                <i className="fas fa-tachometer-alt"></i> Dashboard
              </button>
              <button
                className={
                  currentPage === "beneficiaries" ? "nav-btn active" : "nav-btn"
                }
                onClick={() => handleNavigation("beneficiaries")}
              >
                <i className="fas fa-users"></i> Beneficiaries
              </button>
              <button
                className={
                  currentPage === "transactions" ? "nav-btn active" : "nav-btn"
                }
                onClick={() => handleNavigation("transactions")}
              >
                <i className="fas fa-history"></i> Transactions
              </button>
            </>
          )}

          {isLoggedIn && (
            <>
              <button
                className={
                  currentPage === "profile" ? "nav-btn active" : "nav-btn"
                }
                onClick={() => handleNavigation("profile")}
              >
                <i className="fas fa-user"></i> Profile
              </button>
              <button
                className={
                  currentPage === "feedback" ? "nav-btn active" : "nav-btn"
                }
                onClick={() => handleNavigation("feedback")}
              >
                <i className="fas fa-comment"></i> Feedback
              </button>
            </>
          )}

          {isLoggedIn && user?.role === "shop_keeper" && (
            <button
              className={currentPage === "shop" ? "nav-btn active" : "nav-btn"}
              onClick={() => handleNavigation("shop")}
            >
              <i className="fas fa-store"></i> Shop Panel
            </button>
          )}

          {isLoggedIn && user?.role === "admin" && (
            <button
              className={currentPage === "admin" ? "nav-btn active" : "nav-btn"}
              onClick={() => handleNavigation("admin")}
            >
              <i className="fas fa-user-tie"></i> Admin Panel
            </button>
          )}

          <button
            className={currentPage === "about" ? "nav-btn active" : "nav-btn"}
            onClick={() => handleNavigation("about")}
          >
            <i className="fas fa-info-circle"></i> About
          </button>
        </div>

        {isLoggedIn ? (
          <div className="user-info">
            <i className="fas fa-user-circle"></i>
            <span>{user?.name || "User"}</span>
            <button className="logout-btn" onClick={onLogout}>
              <i className="fas fa-sign-out-alt"></i> Logout
            </button>
          </div>
        ) : (
          <button
            className="login-trigger-btn"
            onClick={() => handleNavigation("login")}
          >
            <i className="fas fa-sign-in-alt"></i> Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
