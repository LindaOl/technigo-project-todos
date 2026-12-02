import { Link } from "react-router-dom";
import {
    SquarePen
} from "lucide-react";

import { ProgressCircle } from "../ui/ProgressCircle";

export const ProjectCard = ({
    className = "",
    project
}) => {

    return (

        <Link
            to={`/project/${project.id}`}
            className={`project-card ${className}`}
        >
            <div className="project-icon-container">
                <SquarePen
                    className="list"
                    size={30}
                />
            </div>

            <div className="project-card-info">
                <h2>{project.title}</h2>
                <h3>{project.taskcount} tasks left</h3>
                <p>{project.due}</p>
            </div>
            <ProgressCircle />
        </Link>
    );
};