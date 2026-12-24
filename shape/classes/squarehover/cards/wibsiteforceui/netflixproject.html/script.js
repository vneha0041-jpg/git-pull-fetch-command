const questions = document.querySelectorAll(".question");

questions.forEach(question => {

question.addEventListener("click",()=>{

let answer = question.nextElementSibling;

if(answer.style.display==="block"){

answer.style.display="none";

}else{

document.querySelectorAll(".answer").forEach(item=>{

item.style.display="none";

});

answer.style.display="block";

}

});

});