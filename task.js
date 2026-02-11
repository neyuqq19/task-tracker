import { newID } from "./taskList.js";

export class Task{
    id;
    discription;
    status;
    createdAt;
    updatedAt;

    constructor(data){
        if(typeof data === 'string'){
            this.id = newID;
            this.discription = data;
            this.status = 'todo'
            this.createdAt = new Date().toLocaleString();
            this.updatedAt = new Date().toLocaleString();
        }
        else{
            this.id = data.id;
            this.discription = data.discription;
            this.status = data.status;
            this.createdAt = data.createdAt;
            this.updatedAt = data.updatedAt;
        }
    }


    display(){
        console.log(`
        ID: ${this.id}
        Discription: ${this.discription}
        Status: ${this.displayStatus()}
        Create: ${this.createdAt}
        Last Update: ${this.updatedAt}`);
    }

    displayStatus(){
        if(this.status === 'todo'){
            return `To-Do`;
        }
        else if(this.status === 'done'){
            return `Done`;
        }
        else return `In-Progress`;
 
   }
}
