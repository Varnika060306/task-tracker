const fs = require("fs");
const command = process.argv[2];
let tasks;
let data;
function loadtasks() {
    if (fs.existsSync("tasks.json") === true) {
        try {
            data = fs.readFileSync("tasks.json", "utf-8");
            return JSON.parse(data);
        }
        catch (error) {
            console.log("tasks file is corrupted,starting fresh");
            return [];
        }
    }
    else {
    return [];
  }
}
function savetask(tasks) {
  fs.writeFileSync("tasks.json", JSON.stringify(tasks, null, 2));
}
const status = {
    done:"done",
    in_progress:"in-progress",
    todo:"todo"
};
switch (command) {
    case "add":
        if (!process.argv[3]) {
            console.log("please provide a task description");
            break;
        }
    console.log("you want to add a task");
        tasks = loadtasks();
         const i = tasks.reduce((a, b) => {
           return Math.max(a, b.id);
         }, 0);
    const newtask = {
      id: i + 1,
      description: process.argv[3],
      status: status.todo,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    tasks.push(newtask);
    savetask(tasks);

    break;
  case "list":
        tasks = loadtasks();
        const filter = process.argv[3];
        if (filter) {
            tasks = tasks.filter(task => task.status === filter);
        }
    if (tasks.length !== 0) {
      tasks.forEach((task) => {
        console.log(`${task.id}.[${task.status}] ${task.description}`);
      });
    } else {
      console.log("no task exist");
    }
    break;
    case "delete":
        if (!process.argv[3]) {
            console.log("please provide a task id");
            break;
        }
    tasks = loadtasks();
    const newArr = tasks.filter((task) => {
      return task.id !== Number(process.argv[3]);
    });

    if (tasks.length === newArr.length) {
      console.log("no task found");
    } else {
      savetask(newArr);
      console.log("task deleted");
    }
    break;
    case "update":
        if (!process.argv[3]) {
            console.log("please provide a task id");
            break;
        }
    tasks = loadtasks();
    const task = tasks.find((t) => t.id === Number(process.argv[3]));
    if (task) {
        task.description = process.argv[4];
         task.updatedAt= new Date().toISOString();
      savetask(tasks);
      console.log("task updated");
    } else {
      console.log("task not found");
    }
    break;
    case "mark-done":
         if (!process.argv[3]) {
            console.log("please provide a task id");
            break;
        }
    tasks = loadtasks();
    const tk = tasks.find((t) => t.id === Number(process.argv[3]));
    if (tk) {
        tk.status = status.done;
         tk.updatedAt = new Date().toISOString();
      savetask(tasks);
      console.log("task marked done");
    } else {
      console.log("task not found and not marked");
    }
    break;
    case "mark-in-progress":
         if (!process.argv[3]) {
            console.log("please provide a task id");
            break;
        }
    tasks = loadtasks();
    const tkk = tasks.find((t) => t.id === Number(process.argv[3]));
    if (tkk) {
        tkk.status = status.in_progress;
         tkk.updatedAt = new Date().toISOString();
      savetask(tasks);
      console.log("task marked IN-PROGRESS");
    } else {
      console.log("task not found and not marked");
    }
    break;
  default:
    console.log("unknown commnand");
}