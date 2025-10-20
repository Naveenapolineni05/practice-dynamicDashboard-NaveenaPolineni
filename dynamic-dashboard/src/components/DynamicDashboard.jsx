import React from "react";

function DynamicDashboard() {
    let userName = "Naveena Polineni";
    let isPremiumUser = true;
    let taskList = [
        {
            taskName: "Learn React",
            completed: true
        },
        {
            taskName: "Build an App",
            completed: false
        },
        {
            taskName: "Publish App",
            completed: false
        }
    ];

    let completedTasks = taskList.filter(task => task.completed).length;

    let inCompleteTasks = taskList.length-completedTasks;

    return (
        <div>
            {new Date().toLocaleDateString()}
            <h1>Hello {userName}</h1>
            {isPremiumUser ?
                <h2> "Thank you for being a premium member!"</h2>
                :
                <h2>"Upgrade to premium to enjoy exclusive
                    features!"</h2>
            }
            {taskList.map(task => <h3 style={{ color: task.completed ? "green" : "" }}>{task.taskName}    {task.completed ? "\u2705" : "\u274C"}</h3>)}
            <p>Completed Tasks : {completedTasks}</p>
            <p>Incomplete Tasks : {inCompleteTasks}</p>
        </div>
    );


}

export default DynamicDashboard;