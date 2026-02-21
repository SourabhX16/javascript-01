////  JS is a loose language yk...{loosely typed}
// var fname = "sourabh";
// var lname = "ji";
// var ---- = " variable (variablename)"
//------------------------------------------------
// console.log("value of fname is ", fname);
// console.log("") = print something/display output
// fname = "ankit";
// console.log("value of fname is ", fname);
// fname = "32";
// console.log("value of fname is ", fname);
//------------------------------------------------------
// SYNTAX:
// function name(parameters) {
//   code here
//   return something;  // optional
// }//  }
// function addnumbers(number1, number2) {
//   var result = number1 + number2;
//   console.log("Result is  : ", result);
// }

// addnumbers(2, 3);
// addnumbers(78, 2);

// lets see for subtraction: better way here is to just return num1 + num2 and directly call function rather than defining a variable and then returning it .
// function subtractNum(num1, num2) {
//   return num1 - num2;
// }
// let diff = subtractNum(5, 3);
// console.log(diff);
// console.log(diff * 10);

// Why direct return is better:
// Less code
// No extra variable taking memory
// Easier to read
// Same result

// When to use a variable before return:
// Complex calculation you want to debug
// Need to use the value multiple times in the function
// Makes code clearer with a descriptive name
// eg : function subtractNum(num1, num2) {
//     var diff = num1 - num2;
//     return diff;  // Extra step for no benefit
// }
//----------------------------------------------------------
// //condition = ya to hoga ya to nhi hoga
// // condition = true or false (boolean)

// let age = 19;
// let condition = age >= 18;

// if (condition) {
//   console.log("Your allowed to vote ");
// } else {
//   console.log("Your aint allowed to vote bro ");
// }

// // below code isnt needed not needed cuz we used "else"
// //if (conditionKaULTA) {
// // console.log("Your aint allowed to vote bro ");
// //}
// -------------------------------------------
// && = AND (both conditions must be true)
// ! = NOT (reverses true/false)
// approach 1 (gives desired outcome)
// var age = 50;

// var childclass = age <= 12;
// var teenclass = age > 12 && age <= 19;
// var adultclass = age > 19 && age <= 45;
// var seniorclass = age > 45;
// ----> this works fine but this is too much verbose

// or

// approach 2 (doesn't gives desired outcome)
// var age = 18;

// var childclass = age <= 12;
// var teenclass = !childclass && age <= 19;
// var adultclass = !teenclass && age <= 45;
// var seniorclass = !adultclass;
// -----> this doesnt works as when we take age like 12 we get childclass ,but also an adultclass cuz 12 is <=45 . we dont get teenclass/seniorclass due to !childclass and !adultclass...
//        Hence this becomes wrong as per our need. we want correct formating using correct conditions but they dont work here .
//        but above code fixes this problem by using correct conditions.

// if (childclass) {
// console.log("You are a child");
// }

// if (teenclass) {
// console.log("You are a teen");
// }

// if (adultclass) {
// console.log("You are an adult");
// }

// if (seniorclass) {
// console.log("You are a senior citizen");
// }

// to fix all this verbose and if new ages comes , we would need to change conditions again and again in approach 1 .
// we will use if with { else if }

// var age = 110;
// var childclass = age <= 12;
// var teenclass = age <= 19;
// var adultclass = age <= 45;
// var seniorclass = age > 45 && age <=105;

// if (childclass) {
// console.log("You are a child");
// }
// else if (teenclass) {
// console.log("You are a teen");
// }
// else if (adultclass) {
// console.log("You are an adult");
// }
// else if (seniorclass) {
// console.log("You are a senior citizen");
// }
// else {
//     console.log("!!!SARI CONDITIONS FAIL HOGYI..")
// }

// this means check first condition {say=childclass} if its true ignore rest of the bottom ones
// if first condition is false we jump to next condition
// repeat it till last condition
// last "else" condition is seen as when all the conditions are false use this..
//----------------------------------------------------------------------------
//LOOPS :
// for
// while
// Do while
// Foreach
// Forof
// Map
// forin
// iterators
// filter
// reduce
// entries,keys

//1. FOR LOOP:
// for (initializer; condition; increment; ) {
//     // code jisko loop krvana hai
// }
//   Init     Condition Increment=Har Turn mai x ko 1 se aage badha do
// for (var x = 1; x <= 10; x = x + 1) {
//   console.log("Meri X ki value", x);
// }
// console.log("Now X value is", x);

/* DRY RUN
 *  X          Condition <= 10     X = x+1    Console
 *  1           1 <= 10             2          1
 *  2           2 <= 10             3          2
 *  3           3 <= 10             4          3
 *  ...
 *  10          10 <= 10            11         10
 *  11          11 <= 10 (false)    STOP
 * LOOP TUT GYI YAHA (LOOP BREAKS!!!)
 */

//2. WHILE LOOP: code ko tab tak ghumao jab tak kaam na pura hojaye...
//.  We only know the condition but don't know how many iterations

// function getnumberFactor(min, max)
//{
//   return Math.floor(Math.random() * (max - min + 1)) + min;
// }

// var Filesize = 1024;
// var CurrentFileSize = 0;

// while (CurrentFileSize < Filesize) {
//   console.log("File ko download krte jao");
//   CurrentFileSize = CurrentFileSize + 1024;
// }

// 3. do while loop : always the code will run 1 time anyways . then we go to the conditions .
// first code then conditions

// var Filesize=1024;
// var CurrentFileSize=3000;
// do{
//   console.log("File ko download krte jao");
//   CurrentFileSize = CurrentFileSize + 512;
// } while (CurrentFileSize < Filesize)
// here even the condition is false , still the code runs "once". hence we say doWhile loop runs code first once always then proceed to the conditions.
