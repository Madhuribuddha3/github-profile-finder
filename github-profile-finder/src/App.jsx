import { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);

  const searchUser = async () => {
    if (!username) {
      alert("Please enter a GitHub username");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `https://api.github.com/users/${username}`
      );

      if (response.status === 404) {
        alert("User not found");
        setLoading(false);
        return;
      }

      const data = await response.json();
      setUserData(data);
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        fontFamily: "Arial",
      }}
    >
      <h1>GitHub Profile Finder</h1>

      <input
        type="text"
        placeholder="Enter GitHub Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{
          padding: "10px",
          width: "250px",
        }}
      />

      <button
        onClick={searchUser}
        style={{
          marginLeft: "10px",
          padding: "10px",
          cursor: "pointer",
        }}
      >
        Search
      </button>

      {loading && <h2>Loading...</h2>}

      {userData && (
        <div style={{ marginTop: "30px" }}>
          <img
            src={userData.avatar_url}
            alt="Profile"
            width="150"
            style={{ borderRadius: "50%" }}
          />

          <h2>{userData.name}</h2>

          <p>{userData.bio}</p>

          <p>
            <strong>Followers:</strong>{" "}
            {userData.followers}
          </p>

          <p>
            <strong>Following:</strong>{" "}
            {userData.following}
          </p>

          <p>
            <strong>Public Repositories:</strong>{" "}
            {userData.public_repos}
          </p>

          <a
            href={userData.html_url}
            target="_blank"
            rel="noreferrer"
          >
            View GitHub Profile
          </a>
        </div>
      )}
    </div>
  );
}

export default App;