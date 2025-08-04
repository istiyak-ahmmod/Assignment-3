/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014  ,department: "cse" };
//write your code here

var email ="@ph.ac.bd";


var emailName = student.name;
var emailRoll = student.roll;
var emailDepartment = student.department;
var Email = emailName + emailRoll +"."+emailDepartment+email;
console.log(Email.toLowerCase());

