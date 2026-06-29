/*=====================================
        EFECTO MÁQUINA DE ESCRIBIR
======================================*/

const texto = `

Hay personas que aparecen por casualidad...

y otras que llegan para quedarse para siempre.

Desde que llegaste a mi vida,

todo parece tener un poco más de color.

Gracias por existir,

Shantal ❤️

`;

let indice = 0;

const typing = document.getElementById("typing");

function escribir(){

    if(indice < texto.length){

        typing.innerHTML += texto.charAt(indice);

        indice++;

        setTimeout(escribir,55);

    }

}

escribir();



/*=====================================
        CREAR ESTRELLAS
======================================*/

const stars = document.getElementById("stars");

for(let i=0;i<180;i++){

    let star=document.createElement("div");

    star.classList.add("star");

    star.style.left=Math.random()*100+"%";

    star.style.top=Math.random()*100+"%";

    star.style.animationDelay=Math.random()*5+"s";

    star.style.animationDuration=(2+Math.random()*4)+"s";

    stars.appendChild(star);

}



/*=====================================
      CORAZONES FLOTANTES
======================================*/

const hearts=document.getElementById("hearts");

function crearCorazon(){

    let heart=document.createElement("div");

    heart.classList.add("floating-heart");

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(15+Math.random()*35)+"px";

    heart.style.animationDuration=(6+Math.random()*6)+"s";

    hearts.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },12000);

}

setInterval(crearCorazon,350);



/*=====================================
        PÉTALOS
======================================*/

const petals=document.getElementById("petals");

function crearPetalo(){

    let petal=document.createElement("div");

    petal.classList.add("petal");

    petal.style.left=Math.random()*100+"vw";

    petal.style.animationDuration=(8+Math.random()*6)+"s";

    petals.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },15000);

}

setInterval(crearPetalo,450);
/*=====================================
        ABRIR LA CARTA
======================================*/

const botonCarta = document.getElementById("openLetter");
const carta = document.getElementById("letterContainer");
const sobre = document.getElementById("envelope");

botonCarta.addEventListener("click", () => {

    carta.style.display = "block";

    setTimeout(() => {

        sobre.classList.add("open");

    }, 400);

});


/*=====================================
        CERRAR CON ESC
======================================*/

document.addEventListener("keydown", (e)=>{

    if(e.key==="Escape"){

        carta.style.display="none";

        sobre.classList.remove("open");

    }

});


/*=====================================
        BOTÓN DE MÚSICA
======================================*/

const music=document.getElementById("music");
const musicButton=document.getElementById("musicButton");

let reproduciendo=false;

musicButton.addEventListener("click",()=>{

    if(!reproduciendo){

        music.play();

        musicButton.innerHTML="⏸️ Pausar Música";

        reproduciendo=true;

    }else{

        music.pause();

        musicButton.innerHTML="🎵 Reproducir Música";

        reproduciendo=false;

    }

});


/*=====================================
        MENSAJE SORPRESA
======================================*/

const sorpresa=document.getElementById("surprise");
const final=document.getElementById("finalMessage");

sorpresa.addEventListener("click",()=>{

    final.style.display="block";

    lluviaCorazones();

});


/*=====================================
        CERRAR MENSAJE
======================================*/

final.addEventListener("click",()=>{

    final.style.display="none";

});


/*=====================================
        LLUVIA DE CORAZONES
======================================*/

function lluviaCorazones(){

    for(let i=0;i<120;i++){

        setTimeout(()=>{

            crearCorazonGigante();

        },i*80);

    }

}

function crearCorazonGigante(){

    let h=document.createElement("div");

    h.innerHTML="💖";

    h.style.position="fixed";

    h.style.left=Math.random()*100+"vw";

    h.style.top="-40px";

    h.style.fontSize=(25+Math.random()*40)+"px";

    h.style.zIndex="9999";

    h.style.pointerEvents="none";

    h.style.transition="8s linear";

    document.body.appendChild(h);

    setTimeout(()=>{

        h.style.top="110vh";

        h.style.transform="rotate(720deg)";

        h.style.opacity="0";

    },50);

    setTimeout(()=>{

        h.remove();

    },8500);

}


/*=====================================
      EFECTO PULSO DEL TÍTULO
======================================*/

const titulo=document.querySelector(".card h1");

setInterval(()=>{

    titulo.style.transform="scale(1.05)";

    setTimeout(()=>{

        titulo.style.transform="scale(1)";

    },500);

},2500);


/*=====================================
      MENSAJE EN CONSOLA
======================================*/

console.log("%c❤️ Para Shantal ❤️",
"font-size:30px;color:#ff4f92;font-weight:bold;");

console.log("%cHecho con muchísimo cariño.",
"font-size:18px;color:white;");
const cerrar = document.getElementById("closeLetter");

cerrar.addEventListener("click", function(){

    carta.style.display = "none";

    sobre.classList.remove("open");

});