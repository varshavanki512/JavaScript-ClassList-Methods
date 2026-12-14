let close1=document.getElementById("btn1")
let open1=document.getElementById("btn2")

let form1=document.querySelector(".form")

close1.addEventListener("click",function(){   // add method
form1.classList.add("form2")
document.querySelector(".form2").style.display="none"
});

open1.addEventListener("click",function(){
form1.style.display="block"
});

