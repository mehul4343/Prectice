document.getElementById("b1").onclick=function(){
    age=document.getElementById("m1").value ;
    if(age>=18){
        document.getElementById("p1").textContent=`You are 18+`;
    }
    else{
        document.getElementById("p1").textContent=`You are not 18+`;
    }

}