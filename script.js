/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  //Write your code here , just console.log
  arr.map((e, i) => {
    if (e.profession == "developer") {
       console.log(`id : ${e.id}, Name : ${e.name}, Age : ${e.age}, Profession : ${e.profession}`);
    }
  });
}

function PrintDeveloperbyForEach() {
  //Write your code here , just console.log
  arr.forEach((e, index) => {
    if (e.profession == "developer") {
       console.log(`id : ${e.id}, Name : ${e.name}, Age : ${e.age}, Profession : ${e.profession}`);
    }
  });
}

function addData() {
  //Write your code here, just console.log
  arr.push({ id: 4, name: "Neel", age: 34, profession: "intern" });
  arr.forEach((e, i) => {
     console.log(`id : ${e.id}, Name : ${e.name}, Age : ${e.age}, Profession : ${e.profession}`);
  });
}

function removeAdmin() {
  //Write your code here, just console.log
  arr.forEach((e, i) => {
    if (e.profession == "admin") {
      delete arr[i];
    }
  });
  arr.forEach((e, i) => {
     console.log(`id : ${e.id}, Name : ${e.name}, Age : ${e.age}, Profession : ${e.profession}`);
  });
}

function concatenateArray() {
  //Write your code here, just console.log
  let arr2 = [
    {
      id: 7,
      name: "Ravi",
      age: 28,
      profession: "developer",
    },
    { id: 5, name: "Kumar", age: 24, profession: "admin" },
    { id: 6, name: "Lokesh", age: 28, profession: "manager" },
  ];
   arr=arr.concat(arr2);
  arr.forEach((e,i)=>{
     console.log(`id : ${e.id}, Name : ${e.name}, Age : ${e.age}, Profession : ${e.profession}`);
  })

}
