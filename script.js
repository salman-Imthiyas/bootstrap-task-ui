// // // var username = prompt ("Entyer your username");
// // // var time = prompt ("Enter time");


// // // if(time === "morning" || time == "Morning"){
// // //     alert ("Good Morning "+username)
// // // }
// // // else if(time === "evening"){
// // //     alert ("Good Evening "+username)
// // // }
// // // else{
// // //     alert ("Good day "+username)
// // // }

// // var a = 69;
// // var b = a % 2 


// // // if(b === 0 ){
// // //     console.log("Even number");
        
// // // }
// // // else {
// // //     console.log("Odd number");
    
// // // }



// // // switch (b) {
// // //     case 1:
// // //         console.log("odd number");
        
// // //         break;

// // //     default:
// // //         console.log("Even number");
        
// // //         break;
// // // }

// // // var a = "aliya muskan";

// // // console.log(a.length);

// // var userinput = "APPLE" ;
// // // var a = userinput.split("");
// // // var b = a.reverse();
// // // var c = b.join("");
// // console.log(userinput.split("").reverse().join(""));

// // var a = 8608893307 ;
// // // var b = String(a);
// // // var c = b.split("");
// // // var d = c.reverse();
// // // var e = d.join("");
// // console.log(String(a).split("").reverse().join(""));

// // increment ++
// // decrement --

// // var a = 10;
// // console.log(a++);
// // a++ ==> a= a+1 ==> 0 --> 1;
// // ++a


// // =================================Loop=========
// // for loop
// // for(i=1; i<5; i++){
//     // console.log(i);
    
// // ....code to repeat
// // }

// // var arr = ["apple", "orange", "milk"];

// var a=10

// for (i=0; i<a; i++){
    
// }
// var a = 10 ;

// for (i=0; i<=a; i++){
//     if (i%2 ===0){
//        console.log(i);
       
//     } else {
//         console.log(i);
        
//     }
// }

// var a = "Hello world";
// var count = "";



// for (i=0; i<a.length; i++){
//     if(a[i] === "a" || a[i] == "e" || a[i] == "i" || a[i] =="o" || a[i] =="u"){
//         count = count + 1;
//     }
// }
// console.log(a[i]);

// console.log(count);
// ---------------------------------------1---------------------------//
// var a = "Hello world";
// var count = "";

// for (i=0; i<a.length; i++){
//         if(a[i] === "a" || a[i] == "e" || a[i] == "i" || a[i] =="o" || a[i] =="u"){
//                 count = count +"*"

//             }else {
//                 count = count+ a[i]
//             }
// }
// console.log(count);

// var a = "Hello world";
// var outp = "";
// for(i=0; i<a.length; i++){
//     outp = outp + a[i];
// }

// console.log("outp:", outp);

// --------------------------------------sum of 2 number find if odd or even------------------------------//

// var userinput = ['2 10'];
// var c = userinput[0].split(" "); // ["2", "9"]
// var firstNum = Number(c[0]) // 2
// var secNum = Number(c[1]); // 9

// var sum = firstNum + secNum;


// if(sum%2 === 0){
//     console.log("Even");
    
// }else{
//     console.log("Odd");
    
// }
// ------------------------------------------Prime Number Check------------------------------------//

// var userinput = ["109"];
// var a = Number(userinput[0]);
// var count = 0;

// for(i=1; i<=a; i++){
//     if(a%i === 0){
//         count++;
//     }
// }
// if(count <= 2){
//     console.log("yes");   
// }else{
//     console.log("no");
    
// }

// // --------------------------------------Check Divisibility by 7----------------------------//

// var userinput = ["343"];
// var a = Number(userinput[0]);

// if(a%7 === 0){
//     console.log("yes");
// }else{
//     console.log("no");
    
// }
// -----------------------------------4. Next Greater Power of 2----------------------------//
// var userinput = ["66"]
// var a = Number(userinput[0]);

// count = 1;

// for(i=0; count<=a; i++){
//     count = count*2
// }
// console.log(count);
// // ---------------------------------5. Palindrome Check---------------------------------//
// var userinput = ["abcdcba"]
// var a = userinput[0].split("");
// var b = a.reverse();
// var c = b.join("");

// if (userinput[0] === c){
//     console.log("yes");
    
// }else{
//     console.log("no");
    
// }
//---------------------------------6. Vowel Check in String----------------------------//
// var userInput = ["rhythm"];
// var a = userInput[0];

// if(a.includes("a") || a.includes("e") || a.includes("i") || a.includes("o") || a.includes("u")){
//     console.log("yes");
    
// }else{
//     console.log("no");
    
// }
// ---------------------------------7. Number Range Check-----------------------------//
// var userInput = [ '3', '2 6' ]
// var a = userInput[1].split(" ");
// var N =  Number(userInput[0]);
// var L = Number(a[0]);
// var R = Number(a[1]);

// if(N>L && N<R){
//     console.log("yes");
    
// }else{
//     console.log("no");
    
// }
// ------------------------------8. Round to Nearest Greater Integer----------------------//
// var userInput = ["3.8"];
// var a = Number(userInput[0]);

// var int = parseInt(a);

// if (a === int){
//     console.log(int);
    
// }else if(a > 0){

//     console.log(int+1);
    
// }else{
//     console.log(int);
    
// }
// ------------------------------14. Odd Digits in a Number----------------------------//
// var userInput = ["24684567891234567890"];
// var a = userInput[0].split("");
// var digit = [];

// for (i=0; i < a.length; i++){
//    var count = Number(a[i]);
//     if(count%2 !== 0){
//         digit.push(count);
//     }
// }

// if (digit.length > 0){
//     console.log(digit.join(" "));
    
// }else{
//     console.log(-1);
    
// }
// // -------------------------------12. Check Divisibility by 13-------------------------//
// var userInput = ["79"];
// var a = Number(userInput[0]);

// if(a%13 === 0){
//     console.log("yes");
    
// }else{
//     console.log("no");
    
// }
// --------------------------------13. Perfect Square Product---------------------------//
// var userInput = ["17 17"]
// var a = userInput[0].split(" ");

// var N = a[0];
// var M = a[1];

// var total = N*M;
// var root = Math.sqrt(total);

// if(root%1 === 0){
//     console.log("yes");
    
// }else{
//     console.log("no");
    
// }
// // --------------------------------11. Print Factors of a Number---------------------------//
// var userInput = ["10"];
// var a = Number(userInput[0]);
// var Factors = [];

// for (i=1; i<=a; i++){
//     if(a%i === 0){
//         Factors.push(i);
        
//     }
// }
// console.log(Factors.join(" "));
// -----------------------------------20. Reverse a Number ------------------------------//
// var userInput = ["260"];
// var a = userInput[0].split("");
// var b = a.reverse();
// var c = b.join("");

// console.log(Number(c));
// ---------------------------------15. Ninja Clan Difference---------------------------//
// var userInput = ["10 100"];
// var a = userInput[0].split(" ");
// var b = Number(a[0]);
// var c = Number(a[1]);

// // console.log(Math.abs(c-b));

// if (b > c){
//     console.log(b-c);
    
// }else{
//     console.log(c-b);
    
// }
// -----------------------------------Reverse the number -----------------------//

// var ip = 8608893307;
// var op = 0;

// while(ip > 0){
//     var RM = ip % 10;
//     var op = parseInt((op*10)+RM);
//     var ip = parseInt(ip / 10);
    
// }
// console.log(op);

// ----------------------------------------

// var op = 0 

// do{
//     var ip;
//     if(a>0){
//         ip = prompt ("Your total is: "+op+". "+"Enter Your new Amount");
//     }else{
//         ip = prompt("enter a number");
//     }
//     var a  = Number(ip);
//     op = a+op;
    
// }
// while(a > 0 );
// alert ("This is final amount " + op);
// ----------------------------------------------------------------------------------------------------
//  var input = ['a','f','e','f','s','p','a','s','f'];

// //  a = 2
// // f = 3
// // s = 2
// // e = 1
// // p = 1
// var count = [];

// for(i=0; i< input.length; i++){
//     var item = input[i];
//     if(count[item]){
//         count[item] = count[item]+1;
//     }else{
//         count[item] = 1;
//     }
// }

// console.log(count);
// ---------------------------------------------------------------------------------------------------------
// var num = 20;
// var count = 0;
// for(i=0; i <= num; i++){
//     if (i%2 === 0 ){
//         console.log(i);
//     }
//     count++
 
// }
// console.log(count);
// ----------------------------------------immutable examples( values cannot be changed )---------------------------------------//

// var a = "welcome";

//  a[0] = "W";

//  console.log(a);
// // ------------------------------------------------------//
// var x = 10;
// var a = x;

// x = 15;

// console.log(x);
// // ------------------------------------------------------//
// var ipname = "salman";
 
// ipname[0] = "I";

// console.log(ipname);
// // ---------------------------------------------Mutable Examples (values can be changed)-----------------------------------------//
// var num = [1,2,3,];

// num[0] = 8;

// console.log(num);
// -------------------------------------------------Obeject----------------------------------
// var obj = {
//     username: "salman",
//     dob: "25-11-1996"
    
// }
// var keyname = "username"

// console.log(obj[keyname]);

// // -------------------------------------------
// var input = [1,2,3,4,5,6,7,8,,9,10];

// // {even: 5, odd: 5}

// for(i=0; i<= input.length; i++){
//     if(i%2 === 0)
// }
// -----------------------------------------------------------------------------
// var books = [
//   { title: "Clean Code", author: "Robert C. Martin", genre: "Programming", available: true },
//   { title: "You Don't Know JS", author: "Kyle Simpson", genre: "Programming", available: false },
//   { title: "The Alchemist", author: "Paulo Coelho", genre: "Fiction", available: true },
//   { title: "1984", author: "George Orwell", genre: "Fiction", available: false },
//   { title: "Eloquent JavaScript", author: "Marijn Haverbeke", genre: "Programming", available: true }
// ];

// var count = {};
// var total = 0;

// for(i=0; i< books.length; i++){
//     if(books[i].available){
//         total++
//     }
//     var grp = books[i].genre;
//     if(count[grp]){
//         count[grp].push(books[i]);
//     }else{
//         count[grp] = [books[i]];
//     }
// }

// console.log("Total available books = "+ total);
// console.log(count);
// // ----------------------------------------------------------------------------------------
// var num = [9,8,5,7,2,54,67,9,1,23,34,69];

// var order = [];
// for(i=0; i<= num.length; i++){
//     for(i=0; j<=num.length; j++)
//     if(num[i]){
//         num[i]>
//     }

// }
// --------------------------------------------------------------------------------------------------
// function checkOddEven(num){
//     if(num% 2 === 0){
//         // console.log("even");
//         return "even"
        
//     }else{
//         // console.log("odd");
//         return "odd"
        
//     }

// }
// var res = checkOddEven(45);

// console.log(res);
// -----------------------------------------------------------------------------------
// // var arr = [1,2,3,4,5,6,7,8,9,10];

// function sumEven(inp){
// var sum = 0;
//     for(i=0; i<=inp.length; i++){
//         var digit = inp[i];
//         if(digit%2 === 0){
//             sum += digit;   
//         }
//     }  
//     return  sum;
// }

// var res = sumEven([1,23,3,41,5,650,708,8,9,10])
// console.log(res);
// -------------------------------------------------1.two sum ----------------------------------//
function twosum(nums, target) {
    for(i=0; i< nums.length; i++){
        for(j=i+1; j< nums.length; j++){
            if(nums[i]+nums[j] === target){
                return [i, j];
            }
        }
    }
}
var res = twosum([2,3,4,6,7], 7);
// console.log(res);
// ----------------------------------------2.add two numbers-----------------------------------//
var x = 121;

function isPalindrome(result){
    
    var str = x.toString()
    var a = str.split("").reverse().join("");

    if(a === str){
        return "yes"
        
    }else{
        return "no"
        
    }
};
// var res = isPalindrome(x)

// console.log(res);
// --------------------------------------------------------------------------------------//
var gtaPlayer = {
    health: 100,
    shield: 50,
    star:0,
    walk: function(){
        if(this.health>0){
            console.log("player walks");
        }else{
            console.log("User dead. restart game!");
        }
    },
    shoot: function(){
        if(gtaPlayer.health>0){
            console.log("user shoots");
            if(gtaPlayer.star<5){
                gtaPlayer.star = gtaPlayer.star+1;
            }else if(gtaPlayer.star===5){
                gtaPlayer.health = 0;
                console.log("Busted! Game Over. Restart game")
            }
        }else{
            console.log("User dead. restart game!");
        }
    },
    beingShot: function(){
        if(gtaPlayer.health>0){
            console.log("player is being shot");
            if(this.health> 0){
                if(this.shield > 0){
                    this.shield-=10;
                }else{
                    gtaPlayer.health = gtaPlayer.health-10;
                }
            }else{
                console.log("Wasted! Game Over!!!");
            }
        }else{
            console.log("User dead. restart game!");
        }
    },
    restartGame: function(){
        this.health = 100;
        this.star = 0;
        this.shield = 50;
    }
};

console.log(Math.floor(Math.random()*6));

// gtaPlayer.walk();
// gtaPlayer.beingShot()
// gtaPlayer.beingShot()
// gtaPlayer.beingShot()
// gtaPlayer.beingShot()
// gtaPlayer.beingShot()
// gtaPlayer.beingShot()
// gtaPlayer.shoot();
// gtaPlayer.shoot();
// gtaPlayer.shoot();
// gtaPlayer.shoot();
// gtaPlayer.shoot();
// gtaPlayer.shoot();
// console.log({health: gtaPlayer.health, shield: gtaPlayer.shield, star: gtaPlayer.star});


// function a(){`
//     console.log("a is clicked");
    
// }
// -----------------------------------------------------------//
var cricket = {
    teamname: "India",
    score:0,
    balls:6,
    player: 5,
    run:0,
    currentplayer: 1,
    batting: function(){
        if(this.currentplayer > this.player){
            console.log("All Player Finished. Final " +this.teamname + this.score);
            return;   
        }
        var num = Math.floor(Math.random()*7);
        this.balls--;
        cricket.run = cricket.run+num;
        console.log(this.teamname + " hits " + num);
        console.log("Remaining balls:" ,this.balls);
        if(num === 0){
            console.log("Player " + this.currentplayer + " Out");
            this.nextplayer();
            return;
        }
        if (this.balls === 0){
            console.log("Player " + this.currentplayer + " completed 1 over.");
            this.nextplayer();
            return;
        }
        this.score = this.run;
            console.log(this.teamname + " Total Score: " + this.score)
        
    },
    nextplayer: function(){
        this.score = this.run; 
        console.log("Player " + this.currentplayer + " total runs:", this.score);

        this.currentplayer++;
        this.balls = 6; 

        if (this.currentplayer <= this.player) {
            console.log("Next batting player: " + this.currentplayer);
        } else {
            console.log("All players completed.");
            console.log("Final Score:", this.score);
        }
    }
        
};


// var cricketAus = {
//     teamname: "Australia",
//     score: 0,
//     balls: 6,
//     players: 5,
//     run: 0,

//     batting: function () {
//         while (this.balls > 0) {
//             var num = Math.floor(Math.random() * 7);
//             this.balls--;
//             this.run += num;
//             console.log(this.teamname + " hits: " + num);
//         }
//         this.score = this.run;
//         console.log(this.teamname + " Total Score: " + this.score);
//         console.log("-----------------------");
//     }
// };

// // INDIA BATTING
// cricketIndia.batting();

// // AUSTRALIA BATTING
// cricketAus.batting();

// // DECIDE WINNER
// if (cricketIndia.score > cricketAus.score) {
//     console.log("Winner: INDIA");
// } else if (cricketAus.score > cricketIndia.score) {
//     console.log("Winner: AUSTRALIA");
// } else {
//     console.log("Match Tied!");
// }
