import React, { useEffect, useState } from "react";
import NavBar from "./navBar";
import SideBar from "./sideBar";
import { Outlet } from "react-router-dom";
import { useUser } from "../userContext";
import { getUserByCookie } from "../../../backendOperation";
import { useNavigate } from "react-router-dom";
import LoadingPage from "../../component/student/loadingPage"

export default function StudentHomePage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false); // NEW
  const { user, setUser } = useUser();
  const navigate = useNavigate();

  async function checkUserByCookie() {
    const response = await getUserByCookie();
    if (response.success) {
   
       setUser(response.user);
    
    } else {
      setUser({
        id: null,
        email: null,
        name: null,
      });
      navigate("/login");
    }
  }

  useEffect(() => {
    // Check if user is logged in
    if (user?.id && user?.email && user?.name) {
      // User is logged in, you can fetch user data or perform any other actions
      console.log("User is logged in:", user);
    } else {
      checkUserByCookie();
    }
  }, [user?.id]);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  const handleCollapseToggle = () => {
    setIsSidebarCollapsed((prev) => !prev);
  };

  const sidebarWidth = isSidebarCollapsed ? 60 : 280;

  if(!user){
    return <LoadingPage/>
  }

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        paddingTop: "70px", // assuming NavBar height
      }}
    >
      <NavBar onToggleSidebar={toggleSidebar} />

      <div style={{ display: "flex", flexGrow: 1 }}>
        {/* Desktop Sidebar */}
        <div className="d-none d-md-block" style={{ width: sidebarWidth }}>
          <SideBar
            isCollapsed={isSidebarCollapsed}
            onToggleCollapse={handleCollapseToggle}
            isOpen={isSidebarOpen}
            onClose={closeSidebar}
          />
        </div>

        {/* Main Content */}
        <div
          style={{
            flexGrow: 1,
            overflowY:
              window.location == "http://localhost:5173/studentHome/home"
                ? "hidden"
                : "scroll",
            // padding: "10px",
            height: "calc(100vh - 70px)",
            // backgroundColor: "orange",
            transition: "margin 0.3s ease",
          }}
        >
          <Outlet />
        </div>
      </div>
    </div>
  );
}
