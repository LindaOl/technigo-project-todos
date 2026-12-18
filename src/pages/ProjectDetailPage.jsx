import { useParams } from "react-router-dom";
import { useTask } from "../context/TaskContext";


export const ProjectDetailPage = () => {
    const { id } = useParams();
    const { projects, tasks, toggleTask } = useTask();
    const currentProject = projects.find((project) => project.id === id);


    if (!currentProject) {
        return <h1>No project found</h1>
    }

    const projectTasks = tasks.filter(
        (task) => task.projectId === currentProject.id && task.completed === false
    );

    const completedTasks = tasks.filter(
        (task) => task.projectId === currentProject.id && task.completed === true
    );

    return (
        <section className="project-detail-main">

            <span>Hello, Project details are here</span>
            <h1>{currentProject.title}</h1>

            <h2>Project tasks:</h2>


            <ul className="listed-tasks">
                {projectTasks.map((task) => (
                    <li key={task.id}>
                        <input
                            type="checkbox"
                            id={task.id}
                            className="task-checkbox"
                            checked={task.completed}
                            onChange={() => toggleTask(task.id)}
                        />
                        <label htmlFor={task.id}>
                            {task.title}
                        </label>
                    </li>
                ))}
            </ul>

            <h2>Completed tasks:</h2>

            <ul className="completed-tasks">
                {completedTasks.map((task) => (
                    <li
                        className="completed-tasks-list"
                        key={task.id}
                    >
                        <input
                            type="checkbox"
                            id={`completed-${task.id}`}
                            className="completed-task-checkbox"
                            checked={task.completed}
                            onChange={() => toggleTask(task.id)}
                        />

                        <label htmlFor={`completed-${task.id}`}>
                            {task.title}
                        </label>
                    </li>
                ))}
            </ul>

        </section>
    );
};