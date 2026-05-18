let balance=0;

function addTransaction(){

let text=
document.getElementById("text").value;

let amount=
parseFloat(
document.getElementById("amount").value
);

if(text==="" || isNaN(amount)){

alert(
"Please enter valid data"
);

return;

}

balance+=amount;

document.getElementById(
"balance"
).innerText=

`Balance: $${balance}`;

let li=
document.createElement("li");

li.innerHTML=

`${text}
<span>$${amount}</span>`;

document.getElementById(
"list"
).appendChild(li);

document.getElementById(
"text"
).value="";

document.getElementById(
"amount"
).value="";

}