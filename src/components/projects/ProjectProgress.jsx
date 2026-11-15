import { ProjectCard } from "./ProjectCard";

import {
    ListChecks, CircleCheck, LoaderCircle, Calendar
} from "lucide-react";

export const ProjectProgress = () => {

    return (
        <div className="project-progress-container">
            <h1>Projects in progress</h1>
            <ProjectCard
                icon={<ListChecks className="list" size={30} />}
                tasks="14 tasks left"
                due="Due Nov 14, 2026"
                title="Project Name"
            />

            <ProjectCard
                icon={<ListChecks className="list" size={30} />}
                tasks="14 tasks left"
                due="Due Nov 14, 2026"
                title="Project Name"
            />

        </div>
    );
};