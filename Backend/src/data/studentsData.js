export const students = [
    { id: 1, name: "Soniya", course: "BSC" },
    { id: 2, name: "Appi", course: "BSC" },
    { id: 3, name: "Rujna", course: "BSC" },
    { id: 4, name: "Kashyabi", course: "BSC" },
];

let nxtID = 5;

export function generateId(){
    return nxtID++;
}