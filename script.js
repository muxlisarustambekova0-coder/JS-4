
let number 
while (true) {
    number = +prompt("Son kiriting biz uni juft yoki toqligini bilib beramiz")
    if(number == " " || isNaN(number)){
        alert("Noto'g'ri kiritingiz, boshidan kiriting")
    }else{
        break
    }
}
if (number % 2 == 0) {
    alert("Bu son juft")
} else {
    alert("Bu son toq")
}



































