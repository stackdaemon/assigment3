/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
var divideArea=area/2;
console.log(divideArea);


/** Problem -02 ( Cycle or Laptop ) */
var money = 45000;
//write your code here
if (money >= 25000){
     console.log("Laptop");
}else if(money >= 10000){
     console.log("Cycle");
}else{
     console.log("Chocolate");
}


/** Problem -03 ( Medicine Planner ) */
var lastDay = 4 ;
//write your code here
for (var day = 1; day <= lastDay; day++){
     if(day % 3 === 0){
          console.log( day +" - "+ "medicine");
     }else{
          console.log( day +" - "+ "rest");
     }
}

/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here
if(fileName.includes('.pdf') || fileName.includes('.docx')||fileName.startsWith('#')){
     console.log("Store");
}else{
     console.log("Delete");
}

/** Problem 05 - ( PH Email Generator )  */
var student= {
      name: "jhanku" ,
      roll: 1014 ,
      department: "cse" };
//write your code here
var email=(student.name+ student.roll +"." + student.department + "@ph.ac.bd")
console.log(email);

/** Problem 06 :  (Current Salary )  */
var experience = 3;
var startingSalary = 15000;
//write your code here
var currentSalary =startingSalary;
for (var year = 1; year <= experience; year++){
     var increase = currentSalary*(5/100);
     currentSalary= currentSalary+increase
}
console.log(currentSalary.toFixed(2));