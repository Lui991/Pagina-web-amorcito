
document.addEventListener("mousemove", function(e){
    const CorazonCursor = document.getElementById("CorazonCursor");
    CorazonCursor.style.left = e.pageX + 'px';
    CorazonCursor.style.top = e.pageY + "px";

    CorazonCursor.style.transform = "translate(-50%, -50%) scale(1.3)";
    setTimeout(() => {
        CorazonCursor.style.transform = "translate(-50%, -50%) scale(1)";        
    }, 100);
});

const container = document.getElementById("Corazonflotante");
function CreacionCorazon(){
    const corazon = document.createElement("div");
    corazon.className = "corazon";

    const size = Math.random() * 15 + 15;
    corazon.style.width = size + "px";
    corazon.style.height = size + "px";

    corazon.style.left = Math.random() * window.innerWidth + "px";

    const duracion = Math.random() * 10 + 5;
    corazon.style.animationDuration = duration + "s";

    corazon.style.animationDelay = Math.random() * 5 + "s";

    container.appendChild(corazon);

    setTimeout(() => corazon.remove(), duracion * 1000);
}

setInterval(createCorazon, 200);

window.onload = function() {
    const bgMusic = document.getElementById("bgMusic");
    bgMusic.volume = 0.6;
    
    let Amor = prompt("Introduce tu nombre, mi amor:");
    if (Amor && Amor.trim() !== ""){
        document.getElementById("mainheading").innerHTML = "Mi querida ${Amor} ❤️";
        document.getElementById("NombreAmor").innerText = Amor;

        setTimeout(() =>{
            alert('Bienvenida, mi amor ${Amor}! 💕\n\nEsta carta esta hecha para ti.');
            showConfetti();
        }, 500);

        setTimeout(() =>{
            document.getElementById("Mensajesecreto").classList.add("show");
        }, 10000);

        const Diasdespues = Math.floor(Math.random() * 10000) + 10;
        animateCounter("Mensajesecreto", Diasdespues);
    } else {
        alert("Por favor, refesca esta pagina para entrar a esta carta 💕");
    }
}

function animateCounter(id, target){
    const element = document.getElementById(id);
    const duracion = 2000;
    const steptime = 20;
    const steps = duracion / steptime;
    const incremento= target /steps;
    let current = 0;

    const timer = setInterval(() => {
        current += incremento;
        if(current >= target) {
            clearInterval(timer);
            current = target;
        }
        element.textContent = Math.floor(current);
    }, steptime);
}

function showConfetti() {
    for(let i=0; I<50; i++){
        createCorazon();
    }
}

document.querySelectorAll('.foto-posicion').forEach(foto =>{
    foto.addEventListener('click', function() {
        this.innerHTML = '<i class="fas-corazon" style="color: var(--primary-color); animation: pulse 0.5s ease-out;"></i>';
        setTimeout(() =>{
            this.innerHTML = '<i class="fas-corazon"></i>'
        }, 500);
    });
});

document.addEventListener('click', function(){
    const bgMusic = document.getElementById("bgMusic");
    if(bgMusic.paused){
        bgMusic.play();
    }
}, {once:true});

