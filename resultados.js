let correctas = localStorage.getItem("correctas");
let incorrectas = localStorage.getItem("incorrectas");
let contenedor = document.getElementById('imagen');
contenedor.style.width = "100vw";
contenedor.style.height = "100vh";
contenedor.style.textAlign = "center";
let img = document.createElement('img');
document.getElementById("correctas").textContent =
"Respuestas correctas: " + correctas;

document.getElementById("incorrectas").textContent =
"Respuestas incorrectas: " + incorrectas;
if(correctas <= 12 && correctas >= 9 ){
    
    img.src ='albert.png';
    contenedor.appendChild(img)
    correctas = 0;
    incorrectas = 0;
}
else if ( correctas <= 8 && correctas >= 6){
    img.src ='turing.png';
    contenedor.appendChild(img)
    correctas = 0;
    incorrectas = 0;
}
else ( correctas <= 5 && correctas >= 0)
{
     img.src ='triste.png';
    contenedor.appendChild(img)
    correctas = 0;
    incorrectas = 0;
}