import { NavLink } from "react-router-dom";
import {
    House,
    CalendarDays,
    CirclePlus,
    ListChecks,
    Settings
} from "lucide-react";

export const BottomNavigation = () => {

    return (
        <nav
            className="bottom-navigation"
            aria-label="Main navigation"
        >
            <NavLink
                to="/"
                end
                className="navigation-link"
            >
                <House className="navigation-icon"
                    size={26} />
                <span>Home</span>
            </NavLink>

            <NavLink
                to="/calendar"
                className="navigation-link"
            >
                <CalendarDays className="navigation-icon"
                    size={26} />
                <span>Calendar</span>
            </NavLink>

            <NavLink
                to="/add"
                className="navigation-link add-link"
            >
                <CirclePlus className="navigation-icon"
                    size={48} />

            </NavLink>

            <NavLink
                to="/tasks"
                className="navigation-link"
            >
                <ListChecks className="navigation-icon"
                    size={26} />
                <span>Tasks</span>
            </NavLink>

            <NavLink
                to="/settings"
                className="navigation-link"
            >
                <Settings className="navigation-icon"
                    size={26} />
                <span>Settings</span>
            </NavLink>
        </nav>
    );
};
