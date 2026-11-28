import { useEffect, useState } from "react";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import SchedulePage from "./pages/SchedulePage";
import AnnouncementsPage from "./pages/AnnouncementsPage";
import StudentsPage from "./pages/StudentsPage";
import ProfilePage from "./pages/ProfilePage";
import ContactPage from "./pages/ContactPage";

const publicRoutes = ["home", "login", "contact"];

function routeFromHash() {
  return window.location.hash.replace("#/", "") || "home";
}

export default function App() {
  const [route, setRoute] = useState(routeFromHash);
  const [loggedIn, setLoggedIn] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      const next = routeFromHash();
      setRoute(!loggedIn && !publicRoutes.includes(next) ? "login" : next);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [loggedIn]);

  const navigate = (next: string) => {
    window.location.hash = `/${next}`;
    setRoute(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const login = () => {
    setLoggedIn(true);
    navigate("dashboard");
  };

  const logout = () => {
    setLoggedIn(false);
    setNotificationsOpen(false);
    navigate("login");
  };

  const privateProps = {
    route,
    navigate,
    logout,
    notificationsOpen,
    setNotificationsOpen,
  };

  if (route === "home") return <HomePage navigate={navigate} />;
  if (route === "contact") return <ContactPage navigate={navigate} />;
  if (route === "login" || !loggedIn) return <LoginPage navigate={navigate} onLogin={login} />;
  if (route === "schedule") return <SchedulePage {...privateProps} />;
  if (route === "announcements") return <AnnouncementsPage {...privateProps} />;
  if (route === "students") return <StudentsPage {...privateProps} />;
  if (route === "profile" || route === "profile-saved") {
    return <ProfilePage {...privateProps} savedView={route === "profile-saved"} />;
  }
  return <DashboardPage {...privateProps} />;
}
