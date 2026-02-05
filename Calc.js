let inp=document.getElementById("input");
function fun(a){
    inp.value+=a;
}
function cal(){
    inp.value=eval(inp.value);
}
function clr(){
    inp.value="";
}