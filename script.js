//Bitwise AND

function bitwiseAND(a,b){
    return a&b;
}

function bitwiseOR(a,b){
    return a|b;
}

function bitwiseXOR(a,b){
    return a^b;
}
console.log(bitwiseAND(7,12));
console.log(bitwiseOR(7,12));
console.log(bitwiseXOR(7,12));


function redundant(str){
    return function(){
        return str;
    }
} 
const f1=redundant("apple")
console.log(f1());


function redundant(str){
    return function(){
        return str;
    }
}
const f2=redundant("car")
console.log(f2());


function getNotesDistribution(students) {
    return students
        
        .flatMap(student => student.notes)

        
        .filter(note => note >= 1 && note <= 5)

    
        .reduce((acc, note) => {
            acc[note] = (acc[note] || 0) + 1;
            return acc;
        }, {});
}

console.log(getNotesDistribution([
  {
    name: "Steve",
    notes: [5, 5, 3, -1, 6]
  },
  {
    name: "John",
    notes: [3, 2, 5, 0, -3]
  }
]));