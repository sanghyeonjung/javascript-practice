function showMessage() {
    alert("Hello everyone!");
}
let message = "Hello";
let user = "John";
let age = 25;

var m = "Hello";
var u = "John";
var a = 25;

result = prompt("Enter your age:", 18);
if(result > 20)
    alert("You are old enough to drive");
else
    alert("You are not old enough to drive");


let function1 = function(){
    console.log("Function expression");
};
let funcion2 = (par1, par2)=>{
    mul = par1 * par2;
    console.log(mul);
    debugger;
    console.log(par1 + par2);
    return par1 + par2;
}

let ask = (question, yes, no) => {
    if (confirm(question)) yes()
    else no()
};

ask (
    "동의하십니까?",
    () => alert("동의하셨습니다."),
    () => alert("취소 버튼을 누르셨습니다.")
);

console.log(funcion2(2,3));

let arr = {
    0: "Hello",
    1: "World",
    length: 2
};