 const colors = ["red", "green", "blue", "orange", "purple","tomato", "pink", "cyan", "yellow","skyblue"];
    let index = 0;

    function changeColor() {
      document.body.style.backgroundColor = colors[index];
      index = (index + 1) % colors.length;
    }


// complete btn part
// Time function
function timeFunction(){
    var time=today.getHours()+' : '+today.getMinutes()+' : '+today.getSeconds();
    return time;
}

let count=0;
    // btn-1
document.getElementById('submit-1').addEventListener('click', function(event) {
  alert("Board updated Successfully");
  // Disable button
  this.disabled = true;
  this.style.backgroundColor = 'gray';
  this.style.border = 'none';

  // Decrement part
  const decElement = document.getElementById('decrement-value');
  let convertedDecVal = parseInt(decElement.innerText);
  convertedDecVal = convertedDecVal - 1;
  decElement.innerText = convertedDecVal;

  // Increment part
  const incElement = document.getElementById('increment-value');
  let convertedIncVal = parseInt(incElement.innerText);
  convertedIncVal = convertedIncVal + 1;
  incElement.innerText = convertedIncVal;


//   history append
// new p tag creating...
const p=document.createElement('p');
// p.id='currentTime';
//add text
const massage1=document.getElementById('massage-1').innerText;
p.innerText = `You have completed the task\n${massage1}\nat ${timeFunction()}`;
document.getElementById('history').appendChild(p);
p.style.padding = "16px";
p.style.backgroundColor = "#e4e8f3";
p.style.color = "black";
p.style.borderRadius="10px";
p.style.marginBottom="10px"
p.style.fontSize="12px"
});

// btn-2
document.getElementById('submit-2').addEventListener('click', function(event) {
  alert("Board updated Successfully");
  // Disable button
  this.disabled = true;
  this.style.backgroundColor = 'gray';
  this.style.border = 'none';

  // Decrement part
  const decElement = document.getElementById('decrement-value');
  let convertedDecVal = parseInt(decElement.innerText);
  convertedDecVal = convertedDecVal - 1;
  decElement.innerText = convertedDecVal;

  // Increment part
  const incElement = document.getElementById('increment-value');
  let convertedIncVal = parseInt(incElement.innerText);
  convertedIncVal = convertedIncVal + 1;
  incElement.innerText = convertedIncVal;


//   history append
// new p tag creating...
const p=document.createElement('p');
// p.id='currentTime';
//add text
const massage1=document.getElementById('massage-2').innerText;
p.innerText = `You have completed the task\n${massage1}\nat ${timeFunction()}`;
document.getElementById('history').appendChild(p);
p.style.padding = "16px";
p.style.backgroundColor = "#e4e8f3";
p.style.color = "black";
p.style.borderRadius="10px";
p.style.marginBottom="10px"
p.style.fontSize="12px"
});

// btn-3
document.getElementById('submit-3').addEventListener('click', function(event) {
  alert("Board updated Successfully");
  // Disable button
  this.disabled = true;
  this.style.backgroundColor = 'gray';
  this.style.border = 'none';

  // Decrement part
  const decElement = document.getElementById('decrement-value');
  let convertedDecVal = parseInt(decElement.innerText);
  convertedDecVal = convertedDecVal - 1;
  decElement.innerText = convertedDecVal;

  // Increment part
  const incElement = document.getElementById('increment-value');
  let convertedIncVal = parseInt(incElement.innerText);
  convertedIncVal = convertedIncVal + 1;
  incElement.innerText = convertedIncVal;

  //   history append
// new p tag creating...
const p=document.createElement('p');
// p.id='currentTime';
//add text
const massage1=document.getElementById('massage-3').innerText;
p.innerText = `You have completed the task\n${massage1}\nat ${timeFunction()}`;
document.getElementById('history').appendChild(p);
p.style.padding = "16px";
p.style.backgroundColor = "#e4e8f3";
p.style.color = "black";
p.style.borderRadius="10px";
p.style.marginBottom="10px"
p.style.fontSize="12px"
});

// btn-4
document.getElementById('submit-4').addEventListener('click', function(event) {
  alert("Board updated Successfully");
  // Disable button
  this.disabled = true;
  this.style.backgroundColor = 'gray';
  this.style.border = 'none';

  // Decrement part
  const decElement = document.getElementById('decrement-value');
  let convertedDecVal = parseInt(decElement.innerText);
  convertedDecVal = convertedDecVal - 1;
  decElement.innerText = convertedDecVal;

  // Increment part
  const incElement = document.getElementById('increment-value');
  let convertedIncVal = parseInt(incElement.innerText);
  convertedIncVal = convertedIncVal + 1;
  incElement.innerText = convertedIncVal;

  //   history append
// new p tag creating...
const p=document.createElement('p');
// p.id='currentTime';
//add text
const massage1=document.getElementById('massage-4').innerText;
p.innerText = `You have completed the task\n${massage1}\nat ${timeFunction()}`;
document.getElementById('history').appendChild(p);
p.style.padding = "16px";
p.style.backgroundColor = "#e4e8f3";
p.style.color = "black";
p.style.borderRadius="10px";
p.style.marginBottom="10px"
p.style.fontSize="12px"
});

// btn-5
document.getElementById('submit-5').addEventListener('click', function(event) {
  alert("Board updated Successfully");
  // Disable button
  this.disabled = true;
  this.style.backgroundColor = 'gray';
  this.style.border = 'none';

  // Decrement part
  const decElement = document.getElementById('decrement-value');
  let convertedDecVal = parseInt(decElement.innerText);
  convertedDecVal = convertedDecVal - 1;
  decElement.innerText = convertedDecVal;

  // Increment part
  const incElement = document.getElementById('increment-value');
  let convertedIncVal = parseInt(incElement.innerText);
  convertedIncVal = convertedIncVal + 1;
  incElement.innerText = convertedIncVal;

  //   history append
// new p tag creating...
const p=document.createElement('p');
// p.id='currentTime';
//add text
const massage1=document.getElementById('massage-5').innerText;
p.innerText = `You have completed the task\n${massage1}\nat ${timeFunction()}`;
document.getElementById('history').appendChild(p);
p.style.padding = "16px";
p.style.backgroundColor = "#e4e8f3";
p.style.color = "black";
p.style.borderRadius="10px";
p.style.marginBottom="10px"
p.style.fontSize="12px"
});

// btn-6
document.getElementById('submit-6').addEventListener('click', function(event) {
  alert("Board updated Successfully");
  // Disable button
  this.disabled = true;

  this.style.backgroundColor = 'gray';
  this.style.border = 'none';

  // Decrement part
  const decElement = document.getElementById('decrement-value');
  let convertedDecVal = parseInt(decElement.innerText);
  convertedDecVal = convertedDecVal - 1;
  decElement.innerText = convertedDecVal;

  // Increment part
  const incElement = document.getElementById('increment-value');
  let convertedIncVal = parseInt(incElement.innerText);
  convertedIncVal = convertedIncVal + 1;
  incElement.innerText = convertedIncVal;

  //   history append
// new p tag creating...
const p=document.createElement('p');
// p.id='currentTime';
//add text
const massage1=document.getElementById('massage-6').innerText;
p.innerText = `You have completed the task\n${massage1}\nat ${timeFunction()}`;
document.getElementById('history').appendChild(p);
p.style.padding = "16px";
p.style.backgroundColor = "#e4e8f3";
p.style.color = "black";
p.style.borderRadius="10px";
p.style.marginBottom="10px"
p.style.fontSize="12px"
});


// final clickCount
let clickCount = 0;
const totalButtons = 6;
const buttons = document.querySelectorAll('.final-task');
buttons.forEach(button => {
  button.addEventListener('click', () => {
    clickCount++;
    if (clickCount === totalButtons) {
      alert('Congrates!!! You have completed all the current task');
    }
  });
});


// history clear btn
const historyBtn=document.getElementById('history-btn');
historyBtn.addEventListener('click',function(){
document.getElementById('history').innerText="";

});


// to get current date and dayname
var today = new Date();
// array
var months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
var days = [
  "Sunday", "Monday", "Tuesday", "Wednesday",
  "Thursday", "Friday", "Saturday"
];
// to get day name,date,month,year
var dayName = days[today.getDay()];
var date = today.getDate() + ' ' + months[today.getMonth()] + ' ' + today.getFullYear();
document.getElementById('current-date').innerText = dayName + ', ' + date;


// discover something part
document.getElementById('discover-something').addEventListener('click',function(){
    window.location.href="./discoverSomething.html";
})
