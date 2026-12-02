import { useTask } from "../../context/TaskContext";
import { ProjectCard } from "./ProjectCard";



export const ProjectProgress = () => {
    const { projects } = useTask();

    return (
        <section className="project-progress-container">
            <h1>Projects in progress</h1>

            {projects.map((project) => (
                <ProjectCard
                    key={project.id}
                    project={project}
                />
            ))}
        </section>
    );
};
