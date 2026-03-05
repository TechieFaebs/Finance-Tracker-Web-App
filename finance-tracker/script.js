
const balance = document.getElementById("balance")
const income = document.getElementById("income")
const expense = document.getElementById("expense")
const list = document.getElementById("list")

const form = document.getElementById("form")
const text = document.getElementById("text")
const amount = document.getElementById("amount")
const category = document.getElementById("category")

const themeToggle = document.getElementById("themeToggle")

let transactions =
JSON.parse(localStorage.getItem("transactions")) || []

let chart

form.addEventListener("submit", addTransaction)

function addTransaction(e){

e.preventDefault()

const transaction = {

id:Date.now(),
text:text.value,
amount:+amount.value,
category:category.value

}

transactions.push(transaction)

updateLocalStorage()

displayTransactions()

updateValues()

text.value=""
amount.value=""

}

function displayTransactions(){

list.innerHTML=""

transactions.forEach(t=>{

const li=document.createElement("li")

li.innerHTML=`
${t.text} (${t.category})
<span>${t.amount}</span>
<button class="delete"
onclick="deleteTransaction(${t.id})">x</button>
`

list.appendChild(li)

})

}

function deleteTransaction(id){

transactions =
transactions.filter(t=>t.id!==id)

updateLocalStorage()

displayTransactions()

updateValues()

}

function updateValues(){

const amounts =
transactions.map(t=>t.amount)

const total =
amounts.reduce((a,b)=>a+b,0)

const inc =
amounts.filter(a=>a>0)
.reduce((a,b)=>a+b,0)

const exp =
amounts.filter(a=>a<0)
.reduce((a,b)=>a+b,0)

balance.innerText="$"+total
income.innerText="$"+inc
expense.innerText="$"+Math.abs(exp)

updateChart(inc,Math.abs(exp))

}

function updateLocalStorage(){

localStorage.setItem(
"transactions",
JSON.stringify(transactions)
)

}

function updateChart(incomeTotal,expenseTotal){

const data={
labels:["Income","Expense"],
datasets:[{
data:[incomeTotal,expenseTotal]
}]
}

if(chart){
chart.destroy()
}

chart=new Chart(
document.getElementById("financeChart"),
{
type:"doughnut",
data:data
}
)

}

themeToggle.addEventListener("click",()=>{

document.body.classList.toggle("dark")

})

displayTransactions()

updateValues()