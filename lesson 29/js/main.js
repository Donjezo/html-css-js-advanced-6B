var emrat = ["naroni","Denati","mati","Tuana","Puhiza"];

console.log(emrat);

console.log(emrat[2])

console.log(emrat[0])

// kjo metod shton nje element ne fund te listes
emrat.push("Rioni")

console.log(emrat);


// metoda pop e largon elementin e fundit ne array
emrat.pop()
console.log(emrat)


// kjo metod shton nje element ne filllim te array ose listes
emrat.unshift("Nina")
console.log(emrat)

//kjo metod largon elementin e par ne liste
emrat.shift()
console.log(emrat)

// kjo metod tregon sa elemente ka ne nje liste
console.log(emrat.length)


console.log(emrat.indexOf("Tuana"))



console.log(emrat.includes("Arti"))
console.log(emrat.includes("mati"))


var number = [22,16,12,54,18,12]

console.log(number)


console.log(number.reverse())

number.sort()
console.log(number)

var list1 = [25,65,28]

var list2 = [255,655,285,25,15,45]
// concat  i bashkon dy lista 
var rezultati =  list1.concat(list2)

console.log(rezultati)

console.log(Math.floor(Math.random()*5))
