
// //1 empty array
var student = [];

// //2 enmpty array
var students = new Array();

// //3 string array
var arra = ["arrayyy"]

// //4 number array
var numberarray = [99]

// //5 bolean array
var arraybolean = [true, false]

// //6 mixed array
var mixedarray = [true, 99 , "aray"]

//7
var education = [" SSC", "2) HSC", "3) BCS", "4) BS", "5) BCOM","6) MS", "7) M.PHILL", "8) PHD"]
document.write("Qualifications : " + "<br><br>")
document.write("1)"+education[0] + "<br>" + education[1] + "<br>" + education[2] + "<br>" + education[3] + "<br>" + education[4] + "<br>" + education[5] + "<br>" + education[6] + "<br>" + education[7] + "<br>")

//8

var studentnames = ["Micheal", "John", "Toney"];
var marks = [320, 230, 480]
var totalmarks = 500;
var percentage = [marks[0]/totalmarks*100, marks[1]/totalmarks*100, marks[2]/totalmarks*100]
document.write("Score of " + studentnames[0] +" is " + marks[0] + ". Percentage : " + percentage[0]+ "%" + "<br>")
document.write("Score of " + studentnames[1] +" is " + marks[1] + ". Percentage : " + percentage[1]+ "%" + "<br>")
document.write("Score of " + studentnames[2] +" is " + marks[2] + ". Percentage : " + percentage[2]+ "%" + "<br>")

//9
var colournames = ["red","blue","green"];
document.write(colournames)
var begining = prompt("What color do you want in begining")
var end = prompt("What color do you want in end")

document.write("<br>")

document.write(begining , colournames[0],colournames[1],colournames[2] + "<br>")
document.write(begining , colournames[0],colournames[1],colournames[2]+ end + "<br>")
colournames.unshift("yellow","purple" )
document.write(colournames)
document.write("<br>")

colournames.shift()
document.write("<br>")

document.write(colournames)
document.write("<br>")

colournames.pop()
document.write("<br>")

document.write(colournames)
document.write("<br>")
var newColor = prompt("Enter a color to add"); 
var index = Number(prompt("Enter index"));
colournames.splice(index, 0, newColor);
document.write(colournames)
document.write("<br>")

var indexr = Number(prompt("index of color to remove?"));
var howmuch = Number(prompt("HOw much color to remove"))
colournames.splice(indexr, howmuch);
document.write(colournames);

// 10

var score = [320, 230, 480, 120]
document.write("<br>")
document.write("Score of student : = " + score + "<br>")


score.sort()
document.write("Ordered score of student is : "+score)

//11

var cities = ["karachi", "lahore", "islamabad","queta","peshawar"]
var selectedcity = cities.slice(2,4)
document.write("cities list : "+cities)
document.write("<br>")
document.write("selected cities : "+selectedcity)

//12

var arr = ["This" , "is", "my", "cat"]
document.write(arr + "<br>")

var joined = arr.join(" ")
document.write("String: "+joined)

//13

var fifo = []

fifo.push("keyboard")
fifo.push("mouse")
fifo.push("printer")
fifo.push("monitor")

document.write("Devices: " + "<br>" +fifo + "<br>")

document.write("Out: "+"<br>"+fifo.shift() + "<br>")
document.write("Out: " +"<br>"+fifo.shift() + "<br>")
document.write("Out: " +"<br>"+fifo.shift() + "<br>")
document.write("Out: " +"<br>"+fifo.shift() + "<br>")

//14

var lifo = []

lifo.push("keyboard")
lifo.push("mouse")
lifo.push("printer")
lifo.push("monitor")

document.write("Devices: " + "<br>" +lifo + "<br>")

document.write("Out: "+"<br>"+lifo.pop() + "<br>")
document.write("Out: " +"<br>"+lifo.pop() + "<br>")
document.write("Out: " +"<br>"+lifo.pop() + "<br>")
document.write("Out: " +"<br>"+lifo.pop() + "<br>")

//15

var company = ["Apple", "Samsung", "Nokia", "Sony", "Haier"];

  
  document.write("<select>"+
    "<option>" + company[0]+ "</option>"+
    "<option>" + company[1]+ "</option>"+
    "<option>" + company[2]+ "</option>"+
    "<option>" + company[3]+ "</option>"+
    "<option>" + company[4]+ "</option>"+

    +"</select>");
 


