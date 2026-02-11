#!/usr/bin/env node
import {Tasks} from './taskList.js';
import { readFile, writeFile } from './fileManager.js';

const command = process.argv;

readCommand();


function readCommand(){
    
    let list = new Tasks(readFile());

    switch(command[2]){
        case 'add':
            list.addTask(command[3]);
            break;
        case 'update':
            list.updateTask(Number(command[3]), command[4]);
            break;
        case 'list':
            if(command.length === 3){
                list.listAllTask(command[3]);
            }
            else list.listAllTask();
            break;
        case 'delete':
            list.deleteTask(Number(command[3]));
            break;
        case 'mark-in-progress':
            list.markTask(Number(command[3]), command[2]);
            break;
        case 'mark-done':
            list.markTask(Number(command[3]), command[2]);
            break;
        default:
            console.log('Invalid argument');
    }
writeFile(list.tasks);
}
