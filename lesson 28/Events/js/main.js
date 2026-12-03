var buttoni1 = document.getElementById('btn1')
var buttoni2 = document.getElementById('btn2')

var butoni3 = document.getElementById('btn3')
var butoni4 = document.getElementById('btn4')

buttoni1.onclick = function () 
{
    alert("hello from digital schoo")
}



buttoni2.onmouseover = function(){
    alert("hello from on mous uver butoni 2")
}
butoni3.onmouseleave = function(){
    alert("hello form on mouse leave")
}

butoni4.onmousewheel =function(){
    alert("hello there")
}