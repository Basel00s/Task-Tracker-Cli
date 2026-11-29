# Task-Tracker-Cli

A task tracker written in Node.js that stores tasks in a local JSON file (`task.json`).

## Features

- Add tasks with a status (`todo`, `in-progress`, `done`) and an importance (`low`, `normal`, `high`)
- Update a task's text, status or importance
- Mark a task with a new status
- Delete a task by id or by name
- List all tasks, or only those with a given status
- Each task has an `id`, `createdAt` and `updatedAt`

## Stack

- Node.js (ES modules, `node:fs`), no dependencies

## Setup

```bash
git clone https://github.com/Basel00s/Task-Tracker-Cli.git
cd Task-Tracker-Cli
```

Run commands from the repo folder, since the file path `./task.json` is relative.

## Usage

`main.js` defines these functions (`addTask`, `updateTask`, `markaTask`, `deleteTaskbyId`, `deleteTaskbyName`, `listTasks`). Call them at the bottom of the file, then run `node main.js`. For example:

```js
addTask("Write README", "todo", "high");
markaTask(1, "in-progress");
listTasks("in-progress");
```

<!-- TODO(Basel): the file has no command-line argument parsing yet. Once you add it, replace this section with real commands like `node main.js add "..."`. -->

## Task format

```json
{
  "id": 1,
  "task": "Write README",
  "status": "todo",
  "importance": "high",
  "createdAt": "11/29/2026",
  "updatedAt": null
}
```
