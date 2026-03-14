const form = document.getElementById("farmForm");
const reportList = document.getElementById("reportList");

const farmCount = document.getElementById("farmCount");
const cropCount = document.getElementById("cropCount");
const harvestTotal = document.getElementById("harvestTotal");

const showForm = document.getElementById("showForm");
const showReports = document.getElementById("showReports");
const darkMode = document.getElementById("darkMode");

const formArea = document.getElementById("formArea");
const reportArea = document.getElementById("reportArea");

const search = document.getElementById("search");

let data = JSON.parse(localStorage.getItem("farmData")) || [];


showForm.onclick=()=>{
formArea.classList.add("active");
reportArea.classList.remove("active");
}

showReports.onclick=()=>{
reportArea.classList.add("active");
formArea.classList.remove("active");
displayReports();
}

form.addEventListener("submit",(e)=>{

e.preventDefault();

const report={
name:document.getElementById("name").value,
location:document.getElementById("location").value,
crop:document.getElementById("crop").value,
harvest:document.getElementById("harvest").value,
notes:document.getElementById("notes").value,
date:new Date().toLocaleDateString()
};

data.push(report);

localStorage.setItem("farmData",JSON.stringify(data));

form.reset();

displayReports();

});

function displayReports(){

reportList.innerHTML="";

data.forEach((r,index)=>{

let progress=r.harvest/10;

let card=document.createElement("div");

card.className="report-card";

card.innerHTML=`

<h3>${r.name}</h3>

<p><b>Location:</b> ${r.location}</p>

<p><b>Crop:</b> ${r.crop}</p>

<p><b>Date:</b> ${r.date}</p>

<p><b>Harvest:</b> ${r.harvest} kg</p>

<div class="progress">
<div class="progress-bar" style="width:${progress}%"></div>
</div>

<p>${r.notes}</p>

<button onclick="deleteReport(${index})">Delete</button>

`;

reportList.appendChild(card);

});

updateStats();

}

function deleteReport(index){

if(confirm("Delete this report?")){

data.splice(index,1);

localStorage.setItem("farmData",JSON.stringify(data));

displayReports();

}

}

search.addEventListener("input",()=>{

let value=search.value.toLowerCase();

document.querySelectorAll(".report-card").forEach(card=>{

card.style.display=
card.textContent.toLowerCase().includes(value)
? "block":"none";

});

});

function updateStats(){

farmCount.textContent=data.length;

let crops=new Set(data.map(r=>r.crop));

cropCount.textContent=crops.size;

let total=data.reduce((sum,r)=>sum+Number(r.harvest||0),0);

harvestTotal.textContent=total;

}

updateStats();