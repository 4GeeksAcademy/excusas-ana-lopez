import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

let who = ['The dog', 'My grandma', 'The mailman', 'My bird'];
let action = ['ate', 'peed', 'crushed', 'broke'];
let what = ['my homework', 'my phone', 'the car'];
let when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];

window.onload = function() {
  //write your code here
  console.log("Hello Rigo from the console!");
  document.getElementById ("excuse");
  let excuseElement = document.getElementById("excuse");
  let randomWho=Math.floor(Math.random()* who.length);
  let randomAction=Math.floor(Math.random()* action.length);
  let randomWhat=Math.floor(Math.random()* what.length);
  let randomWhen=Math.floor(Math.random()* when.length);
  console.log (randomWhen);
  console.log(when[randomWhen]);
  let whoPart = who[randomWho];
  let actionPart = action[randomAction];
  let whatPart = what[randomWhat];
  let whenPart = when[randomWhen];
  console.log(whoPart);
  console.log(actionPart);
  console.log(whatPart);
  console.log(whenPart);
  let excuse = `${whoPart} ${actionPart} ${whatPart} ${whenPart}`;
  console.log(excuse);
  excuseElement.textContent = excuse;
};



