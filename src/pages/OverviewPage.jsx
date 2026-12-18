import { Header } from "../components/layout/Header";
import { StatCard } from "../components/ui/StatCard";
import { ProjectProgress } from "../components/projects/ProjectProgress";

import {
    ListChecks, CircleCheck, LoaderCircle, Calendar
} from "lucide-react";


export const Overview = () => {

    return (
        <div>
            <Header title="Overview" />
            <section className="overview-content">
                <div className="stats">
                    <StatCard
                        className="today-stats"
                        icon={<ListChecks className="list" size={28} />}
                        number={12}
                        title="Today"
                    />
                    <StatCard className="progress-stats"
                        icon={<LoaderCircle className="loader" size={28} />}
                        number={3}
                        title="In Progress"
                    />
                    <StatCard className="week-stats"
                        icon={<Calendar className="calendar" size={28} />}
                        number={16}
                        title="This Week"
                    />
                    <StatCard className="completed-stats"
                        icon={<CircleCheck className="completed" size={28} />}
                        number={6}
                        title="Completed"
                    />
                </div>
                <ProjectProgress />
            </section>
        </div>
    )

}
