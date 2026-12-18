import { Link } from "react-router-dom";
import { Calendar } from "lucide-react";

import { ProgressCircle } from "../ui/ProgressCircle";
import { useTask } from "../../context/TaskContext";

export const ProjectCard = ({
    className = "",
    project
}) => {

    const { tasks } = useTask();

    const projectTasks = tasks.filter(
        (task) => task.projectId === project.id
    );

    const completedTasks = projectTasks.filter(
        (task) => task.completed === true
    );

    const tasksLeft = projectTasks.length - completedTasks.length;

    let progress;

    if (projectTasks.length === 0) {
        progress = 0;
    } else {
        progress = Math.round((completedTasks.length / projectTasks.length) * 100);
    }

    return (
        <Link
            to={`/project/${project.id}`}
            className={`project-card ${className}`}
        >


            <div className="project-card-info">
                <h3>{project.title}</h3>
                <h4>{tasksLeft} {tasksLeft === 1 ? "task" : "tasks"} left</h4>
                <p>
                    <Calendar className="list project-card-icon" />
                    {project.due}
                </p>
            </div>

            <ProgressCircle progress={progress} />
        </Link>
    );
};