import { Bell } from "lucide-react";

export const Header = () => {

    return (
        <header className="overview-header">
            <h1>Overview</h1>
            <Bell
                className="notification-icon"
                size={30}
                strokeWidth={2}
            />
        </header>
    );
};