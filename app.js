let emp =["hassan","habib","fardeen","ali","anwer"];
function Check(){
    let emplys = document.getElementById("empName").value.trim().toLowerCase();
    let found = false;
    console.log(emplys);
    for (let i = 0; i <= emp.length; i++) {
        if(emplys == emp[i]){
found = true;
break;
}
}
if (found) {
        document.getElementById("display").innerHTML = "✅"+emplys + " Present in today’s attendance list."
      } else {
        document.getElementById("display").innerHTML =  "❌ " + emplys + " is not present today."
      }

}