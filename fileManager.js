import fs from 'fs';

export function readFile(){
    let data = fs.readFileSync('task.json', 'utf-8');
    if(data){
        const parsedData = JSON.parse(data);
        return parsedData;
    } else return [];
}

export function writeFile(tasks){
    fs.writeFileSync('task.json', JSON.stringify(tasks), 'utf-8');
}
