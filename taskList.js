import { Task } from "./task.js";

export let newID = 1;

export class Tasks{
    tasks;
    constructor(parsedData){
        this.tasks = parsedData.map((item) =>{
            let task = new Task(item);
            newID = Math.max(newID, task.id + 1);
            return task;
        })
    }

    addTask(discription){
        let newTask = new Task(discription);
        this.tasks.push(newTask);
        console.log(`Đã thêm task với id: ${newTask.id}`);
    }

    deleteTask(id){
        this.tasks.forEach((task, index) =>{
            if(task.id === id){
                list.tasks.splice(index, 1);
                console.log(`Đã xóa task có id: ${id}`);
                return;
            }
        })

        
        console.log(`Không tồn tại task có id ${id}`);
    }

    updateTask(id, discription){
        this.tasks.forEach((task) =>{
            if(task.id === id){
                task.discription = discription;
                task.updatedAt = new Date().toLocaleString();
                console.log(`Đã update task với discription mới`);
                return;
            }
        })

        console.log(`Không tồn tại task có id ${id}`);
    }

    markTask(id, status){
        this.tasks.forEach((task) =>{
            if(task.id === id){
                task.status = status;
                console.log(`Đã mark task id ${task.id}`);
                return;
            }
        })

        
        console.log(`Không tồn tại task có id ${id}`);
    }

    listAllTask(){
        this.tasks.forEach((task) =>{
            task.display();
        });
    }
}
