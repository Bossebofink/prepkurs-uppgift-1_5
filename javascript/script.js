

function checkAge(){

    let age = document.getElementById("age").value

    let vip=document.getElementById("vip").checked
    if (age >= 18 ){
    alert("Access Granted")
    }   else if  (vip == true){
    alert("Come in, come in, my favorite VIP customer :)")
    }    else {
    alert("Access Denied")
    }
}





