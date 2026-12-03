var buttoni1 = document.getElementById('btn1')
var buttoni2 = document.getElementById('btn2')

var teksti = document.getElementById('text1')

buttoni1.onclick = function()
{
    teksti.style.color = "red";
    teksti.style.backgroundColor= "lightblue";
    teksti.style.fontSize="100px";
    teksti.style.padding="20px";
    teksti.style.textAlign="center"

}
//buttoni2.onclick = function(){
  //  teksti.style.display="none"
//}

buttoni2.onclick= function(){
    teksti.setAttribute("class","test")
}