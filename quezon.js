const sectionA = ["Anna", "Brian", "Charlie"];
const sectionB = ["Diana", "Ethan" ];


const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
  owner: {
    name: "Marc",
    age: 30,
    
  },
};

const grades = [75, 80, 90];


const allStudent = [...sectionA,...sectionB, "Faith"];

const { brand, model, year} = car;
const {name, age } =car.owner;

const updatedGrade =  grades.map ((grade) => grade +5);



console.log  ("AllStudent:",allStudent);

console.log (`Car: ${brand} ${model} (${year})`);
console.log (`Ownwer: ${name}, ${age}`);

console.log (`Updated Grade: [${updatedGrade.join(",")}]`);
