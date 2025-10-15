let parrafo = document.getElementById("parrafo");
let boton = document.getElementById("boton");

boton.addEventListener("click", function() {
   
    let input = document.getElementById("input").value;
    parrafo.innerText = input;
    
});