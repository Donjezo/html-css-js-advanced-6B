//for(var i=0; i<3; i++){
  //  console.log("hello")
//}

//var inputi = document.getElementById("input_id");
//var buttoni = document.getElementById("btn1");
//var  teksti = document.getElementById("teksti");

//buttoni.onclick=function(){
  //  teksti.innerHTML = inputi.value;
//}

//var teksti = "The best school in the world is Digital school";
//var rezultati = teksti.search("Digital school")
//document.getElementById("result1").innerHTML=rezultati


//var teksti = "The best school in the world is Digital school";
//var rezultati = teksti.search(/Digital school/)
//document.getElementById("result2").innerHTML =rezultati


//var teksti = "The best school in the world is Digital school";
//var rezultati = teksti.replace(/Digital school/,"Another School")
//document.getElementById("result3").innerHTML =rezultati

//var teksti = "abcdef";
//var regex =new RegExp('abc')
//document.getElementById("result4").innerHTML =regex.test(teksti)


//var  teksti = "My school is the best school in the world";
//var regex = /school/g
//document.getElementById("result5").innerHTML =teksti.match(regex)


//var  teksti = "My school is the best school in the world";
//var regex = /i/g
//document.getElementById("result6").innerHTML =teksti.match(regex)

//var  teksti = "My school is the best school in the world";
//var regex = /[abc]/g
//document.getElementById("result7").innerHTML =teksti.match(regex)

//var  teksti2 = "Digital school is in top 10 school of the world!";
//var regex = /[0-9]/g;
//document.getElementById("result8").innerHTML =teksti2.match(regex)

var  teksti2 = "My school is the best school in the world!";
var regex = /(top|best|school)/g;
document.getElementById("result9").innerHTML =teksti2.match(regex)