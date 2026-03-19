function PlaceOrder(){
    const alertBox = document.querySelector('.alert');
    alertBox.classList.remove('d-none');

      setTimeout(() => {
   document.querySelector('.alert').classList.add('d-none');
  }, 3000); // 3000 ms = 3 seconds
}

function formValidate(){
    let email = document.getElementById("exampleInputEmail").value;
    let address = document.getElementById("exampleInputAddres").value;

    if(email == "" || address == ""){
        alert("Plotesoni fushat required");
    }
    else{
         alert("Email u dergua me sukeses");
    }
}
