import ContentsCard from "./components/ContentsCard";
import CoursesCard from "./components/CoursesCard";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import UsersPage from "./components/UsersPage";
import Login from "./components/Login";
import Assignments from "./components/Assignments";
import { useState } from "react";

export default function App() {
  const [accessToken, setAccessToken] = useState(
    () => localStorage.getItem("accessToken") || "",
  );
  const [user, setUser] = useState(() => ({
    role: localStorage.getItem("userRole") || "",
    name: localStorage.getItem("userName") || "",
    id: Number(localStorage.getItem("userId")) || null,
  }));
  const [page, setPage] = useState("home");
  const [authMode, setAuthMode] = useState("login");

  const handleAuthenticated = (authenticatedUser) => {
    const name =
      authenticatedUser.firstName || authenticatedUser.username || "user";
    localStorage.setItem("accessToken", authenticatedUser.accessToken);
    localStorage.setItem("userRole", authenticatedUser.role || "");
    localStorage.setItem("userName", name);
    localStorage.setItem("userId", authenticatedUser.id || "");
    setAccessToken(authenticatedUser.accessToken);
    setUser({
      role: authenticatedUser.role || "",
      name,
      id: authenticatedUser.id || null,
    });
    setPage("home");
  };

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userName");
    localStorage.removeItem("userId");
    setAccessToken("");
    setUser({ role: "", name: "", id: null });
    setPage("home");
  };

  const canAccessUsers = user.role === "admin" || user.role === "moderator";
  const canAccessAssignments =
    user.role === "admin" ||
    user.role === "moderator" ||
    (user.role === "user" && Number.isSafeInteger(user.id) && user.id > 0);

  return (
    <>
      <Navbar
        isAuthenticated={Boolean(accessToken)}
        userName={user.name}
        canAccessUsers={canAccessUsers}
        onHome={() => setPage("home")}
        onSignUp={() => {
          setAuthMode("register");
          setPage("auth");
        }}
        onLogin={() => {
          setAuthMode("login");
          setPage("auth");
        }}
        onUser={() => setPage("users")}
        onLogout={handleLogout}
      />
      {page === "assignments" ? (
        canAccessAssignments ? (
          <Assignments role={user.role} userId={user.id} />
        ) : (
          <p role="alert" className="mx-auto max-w-4xl p-8 text-rose-700">
            You do not have permission to view assignments.
          </p>
        )
      ) : page === "users" ? (
        accessToken ? (
          <UsersPage token={accessToken} role={user.role} />
        ) : (
          <Login initialMode="login" onAuthenticated={handleAuthenticated} />
        )
      ) : page === "auth" ? (
        <Login initialMode={authMode} onAuthenticated={handleAuthenticated} />
      ) : (
        <>
          <main className="flex flex-col justify-around w-full max-w-[65em] mx-auto px-4">
            <Hero />
            <ContentsCard
              canAccessAssignments={canAccessAssignments}
              onAssignments={() => setPage("assignments")}
            />
            <CoursesCard />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
