function Home() {
    const user = JSON.parse(localStorage.getItem("user"));

    return (
        <div style={{ padding: "2rem" }}>
            <h2>Welcome, {user.username}!</h2>
            <p>Wheelchair Accessible Required: {user.wheelchairAccessible ? "Yes" : "No"}</p>
            <p>Baby Changing Station Required: {user.babyChangingStation ? "Yes" : "No"}</p>
            <button onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                window.location.href = "/auth";
            }}>
                Logout
            </button>
        </div>
    );
}

export default Home;
