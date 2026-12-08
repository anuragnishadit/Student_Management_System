import React from "react";
import {Outlet,Link} from 'react-router-dom';

function Dashboard() {
    const savedUser = localStorage.getItem("user");
    const user = JSON.parse(savedUser)
    return (
        <div style={styles.container}>
            {/* sidebar */}
            <aside style={styles.sidebar}>
                <h2 style={styles.logo}>My Dashboard</h2>
                <nav>
                    <Link to="/dashboard" style={styles.menuItem}>Dashboard</Link>
                    <Link to="/dashboard/clients" style={styles.menuItem}>Clients</Link>
                    <Link to="/dashboard/courses" style={styles.menuItem}>Courses</Link>
                    <Link to="/dashboard/product" style={styles.menuItem}>Product</Link>
                    <Link to="/dashboard/reports" style={styles.menuItem}>Reports</Link>
                    <Link to="/dashboard/settings" style={styles.menuItem}>Settings</Link>
                    <Link to="/login" style={styles.logout}>LogOut</Link>
                </nav>

            </aside>
            {/* main content */}
            <main style={styles.main}>
                {/* header */}
                <header style={styles.header}>
                    <div>
                        <h2 style={{ margin: "0" }}>Dashboard</h2>
                        <p style={styles.subText}>Welcome Back</p>
                    </div>
                    <div style={styles.userBox}>
                        <div style={styles.avatar}>
                            {user?.name?.charAt(0).toUpperCase() || "U"}

                        </div>
                        <div>
                            <strong>
                                {user?.name || "User"}
                                
                            </strong>
                            <p style={{margin:"0",fontSize:"12px",color:"#777"}}>Student</p>

                        </div>

                    </div>

                </header>
                 {/* Different  */}
                  <Outlet />

               
              
               

            </main>

        </div>
    )
};
const styles = {
    container: {
        display: "flex",
        minheight: "100vh",
        backgroundColor: "#f4f6f9",
        fontFamily: "Arial,sans-serif"

    },
    sidebar: {
        width: "240px",
        backgroundColor: "#111827",
        color: "white",
        padding: "25px 15px",
        position: "fixed",
        left: "0",
        top: "0",
        bottom: "0",
    },
    logo: {
        textalign: "center",
        marginBottom: "40px",
        color: "#60a5fa",
    },
    menuItem: {
        display: "block",
        padding: "1px 15px",
        marginTop: "30px",
        color: "white",
        textDecoration: "none",
        borderRadius: "80px"

    },
    logout:{
        display:"block",
        padding:"14px 15px",
        marginTop:"30px",
        color:"#f87171",
        textDecoration:"none",
        borderRadius:"8px",

    },
    main: {
        marginLeft: "270px",
        width: "calc(100% - 270px)",
        padding: "25px",
    },
    header: {
        backgroundColor: "white",
        padding: "18px 25px",
        borderRadius: "12px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxshadow: "0 2px 10px rgba(0,0,0,0.5)"
    },
    subText: {
        margin: "5px 0 0",
        color: "#777",

    },
    userBox: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
    },
    avatar: {
        width: "45px",
        height: "45px",
        borderRadius: "50%",
        backgroundColor: "#2563eb",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "20px",
        fontweight: "bold",
    },
    
    cardTitle:{
        margin:"0",
        color:"#777",
        fontSize:"14px",
    },
    infoBox:{
        backgroundColor:"white",
        marginTop:"25px",
        padding:"25px",
        borderRadius:"12px",
        boxshadow:"0 2px 10px rgba(0,0,0,0.05)",

    },

    userGrid:{
        display:"grid",
        gridTemplateColumns:"repeat(2,1fr)",
        gap:"20px",
        marginTop:"20px",
    },
    infoItem:{
        backgroundColor:"#f9fafb",
        padding:"15px",
        borderRadius:"8px"
    }
    
}
export default Dashboard;