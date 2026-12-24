let x=document.getElementById("ele1");
 
x.addEventListener("click",function(){
  x.style.color="yellow";
    x.style.backgroundColor="red";
  
})
x.addEventListener("mouseleave",function(){
  x.style.color="black";
    x.style.backgroundColor="white";
  
})
let y=document.getElementById("ele2");
y.addEventListener("mousemove",function(){
  y.style.color="white";
    y.style.backgroundColor="orange";
  
  
})
y.addEventListener("mouseleave",function(){
  y.style.color="black";
    y.style.backgroundColor="white";
})

let z=document.getElementById("ele3");
y.addEventListener("mousemove",function(){
  y.style.color="white";
    z.style.backgroundColor="purple";
  
}) 
 
z.addEventListener("mousemove",function(){
  x.style.color="wine";
    x.style.backgroundColor="green";
    x.innerHTML="bulbasuar";
  
}) 
 
 
 
 
 