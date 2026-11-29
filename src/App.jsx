import ContentsCard from "./components/ContentsCard";
import CoursesCard from "./components/CoursesCard";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import UsersPage from "./components/UsersPage";
import Assignments from "./components/Assignments";
import { useState } from "react";

export default function App() {
  const [showUsersPage, setShowUsersPage] = useState(false);
  const [page, setPage] = useState("");

  return (
    <>
      <Navbar onUser={() => setShowUsersPage(true)} />
      {page === "assignments" ? (
        <Assignments />
      ) : showUsersPage ? (
        <UsersPage />
      ) : (
        <>
          <main className="flex flex-col justify-around w-full max-w-[65em] mx-auto px-4">
            <Hero />
            <ContentsCard onAssignments={() => setPage("assignments")} />
            <CoursesCard />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
