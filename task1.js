// Employee Age Calculator

let dob = new Date("2002-07-11"); // Employee DOB
let currentDate = new Date();

let age = currentDate.getFullYear() - dob.getFullYear();

console.log("Employee Age:", age, "Years");