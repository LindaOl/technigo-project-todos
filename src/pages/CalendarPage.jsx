import { MonthCalendar } from "../components/calendar/MonthCalendar";
import { DayCalendar } from "../components/calendar/DayCalendar";

export const CalendarPage = () => {

    return (
        <div className="calendar-main">

            <MonthCalendar />
            <DayCalendar />
        </div>
    );
};