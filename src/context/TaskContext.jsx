import { createContext, useContext, useState } from "react";

import { initialProjects } from "../data/initialProjects";
import { initialTasks } from "../data/initialTasks";

const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
    const [projects, setProjects] = useState(initialProjects);
    const [tasks, setTasks] = useState(initialTasks);


    return (
        <TaskContext.Provider value={{
            projects,
            setProjects,
            tasks,
            setTasks
        }}
        >
            {children}
        </TaskContext.Provider>
    );
};

export const useTask = () => {
    return useContext(TaskContext);
};