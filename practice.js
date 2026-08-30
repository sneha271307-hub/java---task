console.log("hello javascript");

fullname = "sneha-mishra";
console.log(fullname);

const student = {
  fullname: "sneha-mishra",
  age: 20,
  cgpa: 8.9,
  ispass: true,
};

student.name = "sneha-sharma";

console.log(student.name);

//practice task 1:


const product = {
  title: "ball-pen",
  rating: 5,
  offer: 5,
  price: 270,

};
console.log(product);


// pratice task 2:

const linkdinprofile = {
  username: "sneha",
  post: 34,
  followers: 1000,
  isfollow: true,
  occupation: student,
}

console.log(linkdinprofile);


// practice task 3:

let num = prompt("enter the number:");

if(num % 5 == 0){
  console.log(num,"is a multiple of 5");
} else{
  console.log(num,"not a multiple of 5");
}

//pratcie task 4:
 
let score = prompt("enter the score(0-100): ");
if(score >= 80 && score <= 100){
  console.log(score,"grade is A");
}

else if(score >= 90 && score <= 100){
  console.log(score,"grade is B");
}

//pratice task 5:

for(let num=0; num<= 100; num++){
  console.log("num=",num);
}

//pratice task 6:
for(let num=0; num<= 100; num++){
  if(num % 2 == 0){
    //even num
    console.log("num=",num);
  }
  
}

//pratice task 7:
let game = "24";
let usernum = prompt("enter the guess num:");
while(usernum != game){
  usernum = prompt("you enterd the wrong num : ");

}

console.log("congrats you enter write num");

//pratice task 8:

let fullname = prompt("enter your fullname:");
let username = "@" + fullname + fullname.length; 
console.log(username);

//pratice task 9:

let marks = [85, 97, 44, 45];
let sum = 0;
for(let val of marks){
  sum += val;
}

let avg = sum/marks.length;
console.log('avg marks of class = ${avg}'); 

//pratice task 10:
let items = [250, 645, 900, 50];
for(let i = 0; i< items.length; i++){
  let offer = items[i]/10;
  items[i] -= offer;
}
console.log(items);

//pratice task 11;

let companies = ["google" , "apple"];
companies.splice(1, 0, "ola");

////pratice task 12:

function countvowels(str) {
  let count = 0;
  for(const char of str){
    if(char === "a" ||char === "e" ||char === "i" ||char === "o"){
      count++;
      
    }
  }
  console.log(count);
}

//pratice task 13:

let nums = [67, 52, 39];
let calcsquare = (num) => {
  console.log(num*num);
};
nums.forEach(calcsquare);
