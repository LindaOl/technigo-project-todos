import { ProgressCircle } from "../ui/ProgressCircle";

export const ProjectCard = ({
    className = "",
    title,
    icon,
    tasks,
    due }) => {

    return (
        <article className={`project-card ${className}`}>
            <div className="project-icon-container">
                {icon}

            </div>

            <div className="project-card-info">
                <h2>{title}</h2>
                <h3>{tasks}</h3>
                <p>{due}</p>
            </div>
            <ProgressCircle />
        </article>
    );
};