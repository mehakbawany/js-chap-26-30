var integer = prompt("enter a positive integer(along decimal)")
document.write("<br>Number: "+ integer)
var roundoff = Math.round(integer)
document.write("<br>Round off Value: " + roundoff)
var floor = Math.floor(integer)
document.write("<br>Floor value : " + floor)
var ceil = Math.ceil(integer)
document.write("<br>Ceil value : "+ ceil)
document.write("<br><br>__________")


var integer = prompt("enter a negative floating point(along decimal)")
document.write("<br><br>Number: "+ integer)
var roundoff = Math.round(integer)
document.write("<br>Round off Value: " + roundoff)
var floor = Math.floor(integer)
document.write("<br>Floor value : " + floor)
var ceil = Math.ceil(integer)
document.write("<br>Ceil value : "+ ceil)
document.write("<br><br>__________")

var num =Number( prompt("enter a number"))
var abs = Math.abs(num)
document.write("<br><br>The Absolute Value of Number " + num + " is " + abs)

document.write("<br><br>__________")

var random = Math.ceil(Math.random()*6)
document.write("<br><br>Random dice value :" + random)
var random1 = Math.ceil(Math.random()*6)

document.write("<br><br>Random dice value :" + random1)

document.write("<br><br>__________<br><br>")

var random3 = Math.ceil(Math.random()*2)
if(random3===1){
    document.write(random3+"<br>Random coin Value : Tails")
}
  if(random3===2){
    document.write(random3+"<br>Random coin Value : heads")
}

document.write("<br><br>__________<br><br>")

var random4 =Math.ceil(Math.random()*100)
document.write("Random numbers between 1 and 100 : " + random4)

document.write("<br><br>__________<br><br>")


var userinput = prompt("enter your weight in kilograms")
var weight = parseFloat(userinput)
document.write("The weight of user is " + weight + " Kilograms. ")


document.write("<br><br>__________<br><br>")


var secretNumber = Math.ceil(Math.random()*10)

var userinput = prompt("enter a  number between 1 and 10.")
if(userinput===secretNumber){
  document.write("congrats! you got the right number.")
}
else{document.write("Try again! ")}