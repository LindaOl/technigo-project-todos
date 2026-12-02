export const DayCalendar = () => {

    return (
        <div className="day-calendar-container">
            <div className="daily-tasks-header">
                <div><h2 className="current-day-header">
                    Tue, Nov 11
                </h2>
                </div>
                <div className="daily-tasks-counter">
                    <p>Tasks</p>
                </div>
            </div>

            <div className="daily-tasklist-container">
                <ul>
                    <li>
                        <label>
                            <input type="checkbox" >
                            </input>
                        </label>
                        <span>Buy presents</span>
                    </li>
                    <li>
                        <label>
                            <input type="checkbox" >
                            </input>
                        </label>
                        <span>Order Balloons</span>
                    </li>
                </ul>
            </div>


        </div>
    );
};