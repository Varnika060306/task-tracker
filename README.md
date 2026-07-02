# Task Tracker CLI

A command-line application to track and manage your tasks, built with *Node.js* using only the native ⁠ fs ⁠ module. No external libraries or frameworks.

This is my solution for the [Task Tracker](https://roadmap.sh/projects/task-tracker) project challenge from [roadmap.sh](https://roadmap.sh).

## Features

•⁠  ⁠Add, update, and delete tasks
•⁠  ⁠Mark a task as in-progress or done
•⁠  ⁠List all tasks
•⁠  ⁠List tasks filtered by status (⁠ todo ⁠, ⁠ in-progress ⁠, ⁠ done ⁠)
•⁠  ⁠Tasks are stored locally in a ⁠ tasks.json ⁠ file
•⁠  ⁠The JSON file is created automatically if it does not exist
•⁠  ⁠Graceful handling of missing arguments and a corrupted data file

## Prerequisites

•⁠  ⁠[Node.js](https://nodejs.org/) installed on your machine

## Installation

Clone the repository and move into the project folder:

```bash
git clone https://github.com/Varnika060306/task-tracker.git
cd task-tracker