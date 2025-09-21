import Profile from "./Profile";
import "./App.css";

function App() {
  const users = [
    {
      name: "Leanne Graham",
      role: "Frontend Developer",
      avatarUrl: "https://i.pravatar.cc/300?img=4"
    },
    {
      name: "Ervin Howell",
      role: "Backend Developer",
      avatarUrl: "https://i.pravatar.cc?img=44"
    },
    {
      name: "Clementine Bauch",
      role: "UI/UX Designer",
      avatarUrl: "https://i.pravatar.cc?img=54"
    },
    {
      name: "Patricia Lebsack",
      role: "DevOps Engineer",
      avatarUrl: "https://i.pravatar.cc?img=42"
    },
    {
      name: "Chelsey Dietrich",
      role: "QA Engineer",
      avatarUrl: "https://i.pravatar.cc?img=55"
    },
    {
      name: "Mrs. Dennis Schulist",
      role: "Project Manager",
      avatarUrl: "https://i.pravatar.cc?img=11"
    },
    {
      name: "Kurtis Weissnat",
      role: "Data Scientist",
      avatarUrl: "https://i.pravatar.cc?img=32"
    }
  ];

  return (
    <div className="app-container">
      <h1>User Profiles</h1>
      <div className="profiles-grid">
        {users.map((user, index) => (
          <Profile
            key={index}
            name={user.name}
            role={user.role}
            avatarUrl={user.avatarUrl}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
