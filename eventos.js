document.getElementById('container').addEventListener("click", function() {
    alert("Hola! Soy el Div");
});

document.querySelector("button").addEventListener("click", function(event) {
    alert("Hola! Soy el Botón");
    event.stopPropagation();
});