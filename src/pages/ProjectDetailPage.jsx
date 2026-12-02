import { useParams } from "react-router-dom";
import { useTask } from "../context/TaskContext";


export const ProjectDetailPage = () => {

    const { id } = useParams();
    const { projects, tasks } = useTask();

    const currentProject = projects.find((project) => project.id === id);


    if (!currentProject) {
        return <h1>No project found</h1>
    }

    const projectTasks = tasks.filter(
        (task) => task.projectId === id
    );

    return (
        <section className="project-detail-main">

            <span>Hello, Project details are here</span>
            <h1>{currentProject.title}</h1>

            <h2>Project tasks:</h2>

            {projectTasks.map((task) => (
                <p key={task.id}>
                    {task.title}
                </p>
            ))}

        </section>
    );
};