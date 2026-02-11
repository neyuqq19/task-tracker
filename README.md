# Task Tracker CLI
A solution for the [task-tracker](https://roadmap.sh/projects/task-tracker) challenge from [roadmap.sh](https://roadmap.sh/dashboard)

This is a command-line interface application for tracking tasks.

## Features
- Add tasks with a unique ID and store in a JSON file.
- Update the discription of the task.
- Delete task by id in a list of task.
- Mark the progress of a task.
- List tasks by progress

## Installation
**Clone the Repository**

    git clone --depth=1 https://github.com/neyuqq19/task-tracker

    # Navigate to the project Directory
    cd/task-tracker
## Usage
- **Add a task**
    ```
    task-cli add "Buy food"
    ```
- **Update a task**
    ```
    task-cli update 1 "Buy groceries and cook dinner"
    ```
- **Making a task**
    ```
    task-cli mark-in-progress 1
    task-cli mark-done 1
    ```
- **Deleting a task**
    ```
    task-cli delete 1
    ```
- **Listing tasks**
    ```
    # List all tasks
    task-cli list

    # List tasks by status
    task-cli list done
    task-cli list todo
    task-cli list in-progress
    ```
## Sample JSON structure
    [
        {
            "id":1,
            "discription":"Buy groceries and cook dinner",
            "status":"todo",
            "createdAt":"2/11/2026, 1:40:58 PM",
            "updatedAt":"2/11/2026, 2:00:28 PM"
        }
    ]
