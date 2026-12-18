import { useState } from "react";
import { Header } from "../components/layout/Header";

export const AddTaskPage = () => {

    const [pendingTasks, setPendingTasks] = useState([]);

    return (
        <section className="add-task-container">

            <Header title="Add New Task" />

            <fieldset>
                <form>
                    <div className="category-menu">
                        <label htmlFor="add-task"></label>
                        <select id="add-task" name="adding" required>
                            <option value="" disabled hidden>Category</option>
                            <option value="task">Task</option>
                            <option value="project">Project</option>
                        </select>
                    </div>
                </form>

                <form className="main-form">
                    <div className="add-task-form-container">

                        <label className="input-field">
                            <input type="text" className="task-name" placeholder="Task Name" />
                        </label>

                        <label className="textarea-label">
                            <textarea className="description" placeholder="Add a description..." />
                        </label>

                        <label className="input-field">
                            <input type="date" className="due-date" placeholder="Due Date" onfocus="(this.type='date')" />
                        </label>

                    </div>
                    <button className="add-task-button">
                        Add Task
                    </button>
                </form>



                <form className="main-form">
                    <div className="add-task-form-container">


                        <label className="input-field">
                            <input type="text" className="project-name" placeholder="Project Name" />
                        </label>


                        <label className="textarea-label">
                            <textarea className="description" placeholder="Add a description..." />
                        </label>

                        <label className="input-field">
                            <input type="text" className="due-date" placeholder="Due Date" />
                        </label>

                        {/*Form to create a project task*/}
                        <div className="project-task-list">
                            <h3>Project: INSERT INPUTFIELD VALUE</h3>
                            <span className="not-saved-warning">
                                Tasks are saved on project creation.
                            </span>

                            <h4>Project Tasks ({pendingTasks.length})</h4>
                            <ul>
                                {pendingTasks.map((task) => (
                                    <li key={task.id}>
                                        <span>{task.title}</span>
                                        <span>{task.due}</span>
                                    </li>
                                ))}
                            </ul>

                            <h3>Add project task:</h3>

                            <div className="smaller-task-form">
                                <label className="input-field">
                                    <input type="text" className="task-name" placeholder="Task Name" />
                                </label>

                                <label className="textarea-label">
                                    <textarea className="description" placeholder="Add a description..." />
                                </label>

                                <label className="input-field">
                                    <input type="date" className="due-date" placeholder="Due Date" onfocus="(this.type='date')" />
                                </label>

                                <button type="button" className="add-task-button">
                                    Add project task
                                </button>

                            </div>
                        </div>



                    </div>
                    <button type="submit" className="add-project-button">
                        Create Project
                    </button>
                </form>


            </fieldset>

        </section>
    );
};