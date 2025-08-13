let num1 = parseFloat(prompt("استاد لطفا عدد اول را وارد کنید:"));
let cal = prompt("استاد لطفا عملگر ریاضی را وارد کنید (+, -, *, /):");
let num2 = parseFloat(prompt("استاد لطفا عدد دوم را وارد کنید:"));


function calculator(num1,cal,num2) {
  let result;

  if (cal === "+") {
    result = num1 + num2;
  }
   else if (cal === "-") {
    result = num1 - num2;
  }
   else if (cal === "*") {
    result = num1 * num2;
  }
   else if (cal === "/") {
      result = num1 / num2;
   }
    else {
    result = "عملگر نامعتبر است!";
  }

  
  console.log("نتیجه :" + result);
  return result;
}//استاد کد در console.log کار نمیکند 

console.log(calculator(num1,cal,num2));
