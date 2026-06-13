import { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import DashboardPage from "./DashboardPage";
import ProfilePage from "./ProfilePage";
import ResultsPage from "./ResultsPage";
import AssignmentsPage from "./AssignmentsPage";
import AttendancePage from "./AttendancePage";
import AnnouncementsPage from "./AnnouncementsPage";
import SettingsPage from "./SettingsPage";

const pages = {
  dashboard: DashboardPage,
  profile: ProfilePage,
  results: ResultsPage,
  assignments: AssignmentsPage,
  attendance: AttendancePage,
  announcements: AnnouncementsPage,
  settings: SettingsPage,
};

export default function PageRouter() {
  const { activePage } = useContext(AppContext);
  const PageComponent = pages[activePage] || DashboardPage;
  return <PageComponent />;
}
