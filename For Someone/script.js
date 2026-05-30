const petals = document.querySelector(".petals");

if(petals){

for(let i=0;i<25;i++){

let petal=document.createElement("div");

petal.classList.add("petal");

petal.innerHTML="🌹";

petal.style.left=Math.random()*100+"%";

petal.style.animationDuration=
(5+Math.random()*10)+"s";

petals.appendChild(petal);

}
}

const text =
"I know you're still healing, and I respect that. I just want you to know that I really like you and I would love a chance to be closer to you.";

const typing =
document.getElementById("typing");

if(typing){

let i=0;

function type(){

if(i<text.length){

typing.innerHTML += text.charAt(i);

i++;

setTimeout(type,40);

}

}

type();

}