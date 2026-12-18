import { Route } from "react-router-dom";

import { Overview } from "../pages/OverviewPage";
import { CalendarPage } from "../pages/CalendarPage";
import { TasksPage } from "../pages/TasksPage";
import { AddTaskPage } from "../pages/AddTaskPage";
import { SettingsPage } from "../pages/SettingsPage";
import { ProjectDetailPage } from "../pages/ProjectDetailPage";

export const routes = [
    <Route
        key="overview"
        path="/"
        element={<Overview />}
    />,
    <Route
        key="calendar"
        path="/calendar"
        element={<CalendarPage />}
    />,
    <Route
        key="add"
        path="/add"
        element={<AddTaskPage />}
    />,
    <Route
        key="tasks"
        path="/tasks"
        element={<TasksPage />}
    />,
    <Route
        key="settings"
        path="/settings"
        element={<SettingsPage />}
    />,
    <Route
        key="projectdetails"
        path="/project/:id"
        element={<ProjectDetailPage />}
    />
];