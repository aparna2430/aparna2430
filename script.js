let wishlist=[];


function addItem(item){

wishlist.push(item);


document.getElementById("list").innerHTML =
wishlist.join("<br>");

}



function confirmOrder(){

if(wishlist.length==0){

document.getElementById("message").innerHTML=
"Choose something first Divyansh ❤️";

}

else{

document.getElementById("message").innerHTML=
"Yayy Divyansh 🥰<br>"+
"Your surprise wishlist is ready 🎁<br>"+
"I hope you love it ❤️";

}

}