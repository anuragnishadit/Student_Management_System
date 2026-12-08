

function DashboardHome() {
    const savedUser = localStorage.getItem("user");
    const user = JSON.parse(savedUser)
    return (
        <div>
            {/* welcome section */}
            <section style={styles.welcome}>
                <h1>Welcome :  {user?.name || "User"}</h1>
                <p>This is Your Personal Dashboard, Manage Your Data Courses and Activities From Here.</p>

            </section>

            {/* cards */}
            <section style={styles.cards}>
                <div style={styles.card}>
                    <p style={styles.cardTitle}>Courses</p>
                    <h2>5</h2>

                </div>
                <div style={styles.card}>
                    <p style={styles.cardTitle}>Completed</p>
                    <h2>5</h2>

                </div>
                <div style={styles.card}>
                    <p style={styles.cardTitle}>Progress</p>
                    <h2>5</h2>

                </div>
                <div style={styles.card}>
                    <p style={styles.cardTitle}>Certificates</p>
                    <h2>5</h2>

                </div>

            </section>
            {/* user informantion  */}
            <section style={styles.infoBox}>
                <h2>User Information</h2>
                <div style={styles.userGrid}>
                    <div style={styles.infoItem}>
                        <span>Name : </span>
                        <strong>
                            {user?.name || "Not Available"}
                        </strong>

                    </div>
                    <div style={styles.infoItem}>
                        <span>Email : </span>
                        <strong>
                            {user?.email || "Not Available"}
                        </strong>

                    </div>
                    <div style={styles.infoItem}>
                        <span>Phone : </span>
                        <strong>
                            {user?.phone || "Not Available"}
                        </strong>

                    </div>
                    <div style={styles.infoItem}>
                        <span>Acount : </span>
                        <strong>
                            Active
                        </strong>

                    </div>

                </div>
            </section>


        </div>
    )
};
const styles = {
    welcome: {
        marginTop: "25px",
        backgroundColor: "#2563eb",
        color: "white",
        padding: "30px",
        borderRadius: "12px"
    },
    cards: {
        display: "grid",
        gridTemplateColumns: "repeat(4,1fr)",
        gap: "20px",
        marginTop: "25px",
    },
    card: {
        backgroundColor: "white",
        padding: "20px",
        borderRadius: "12px",
        display: "flex",
        alignItems: "center",
        gap: "15px",
        boxshadow: "0 2px 10px rgba(0,0,0,0.5)"
    },
    cardTitle: {
        margin: "0",
        color: "#777",
        fontSize: "14px",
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
export default DashboardHome;