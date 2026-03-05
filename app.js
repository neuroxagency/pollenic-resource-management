
/* COUNTER ANIMATION */

const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

const update=()=>{

const target=+counter.getAttribute("data-target");

const count=+counter.innerText;

const inc=target/200;

if(count<target){

counter.innerText=Math.ceil(count+inc);

setTimeout(update,10);

}else{

counter.innerText=target;

}

};

update();

});


/* CHART */

const ctx=document.getElementById("wasteChart");

if(ctx){

new Chart(ctx,{

type:"doughnut",

data:{

labels:["Organic","Plastic","Paper","Metal","Other"],

datasets:[{

data:[40,25,15,10,10],

backgroundColor:[
"#14b8a6",
"#22c55e",
"#0ea5e9",
"#f59e0b",
"#64748b"
]

}]

},

options:{
responsive:true
}

});

}


/* PIPELINE CLICK EXPAND */

const steps=document.querySelectorAll(".pipeline-step");

steps.forEach(step=>{

step.addEventListener("click",()=>{

const info=step.querySelector(".extra-info");

if(info.style.display==="block"){
info.style.display="none";
}else{
info.style.display="block";
}

});

});