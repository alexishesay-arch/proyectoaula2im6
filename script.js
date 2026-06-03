// =======================
// BIENVENIDA
// =======================

function guardarNombre(){

    const nombre =
    document.getElementById(
        "nombreUsuario"
    ).value;

    if(nombre.trim()===""){

        alert(
            "Escribe tu nombre"
        );

        return;
    }

    localStorage.setItem(
        "nombreUsuario",
        nombre
    );

    document.querySelector(
        ".bienvenida"
    ).style.display =
    "none";

    document.getElementById(
        "contenidoPrincipal"
    ).style.display =
    "block";

    const cert =
    document.getElementById(
        "nombreCertificado"
    );

    if(cert){

        cert.textContent =
        nombre;
    }
}

window.onload = function(){

    const nombre =
    localStorage.getItem(
        "nombreUsuario"
    );

    if(nombre){

        document.querySelector(
            ".bienvenida"
        ).style.display =
        "none";

        document.getElementById(
            "contenidoPrincipal"
        ).style.display =
        "block";

        const cert =
        document.getElementById(
            "nombreCertificado"
        );

        if(cert){

            cert.textContent =
            nombre;
        }
    }
};

// =======================
// IDIOMAS
// =======================

function cambiarIdioma(){

    const idioma =
    document.getElementById(
        "idioma"
    ).value;

    const heroTitulo =
    document.getElementById(
        "heroTitulo"
    );

    const heroTexto =
    document.getElementById(
        "heroTexto"
    );

    if(idioma==="en"){

        heroTitulo.textContent =
        "Arts: Expression of Human Emotions";

        heroTexto.textContent =
        "Art allows people to express emotions, thoughts and ideas through creativity.";

    }

    else{

        heroTitulo.textContent =
        "Las Artes: Expresión de las Emociones Humanas";

        heroTexto.textContent =
        "El arte permite expresar sentimientos, pensamientos e ideas que muchas veces las palabras no pueden comunicar.";

    }
}

// =======================
// CANVAS
// =======================

const canvas =
document.getElementById(
    "canvas"
);

if(canvas){

    const ctx =
    canvas.getContext("2d");

    canvas.width = 900;
    canvas.height = 500;

    let dibujando =
    false;

    canvas.addEventListener(
        "mousedown",

        () => {

            dibujando = true;

        }
    );

    canvas.addEventListener(
        "mouseup",

        () => {

            dibujando = false;

            ctx.beginPath();

        }
    );

    canvas.addEventListener(
        "mousemove",

        dibujar
    );

    function dibujar(e){

        if(!dibujando){

            return;
        }

        const color =
        document.getElementById(
            "colorPicker"
        ).value;

        const grosor =
        document.getElementById(
            "sizePicker"
        ).value;

        ctx.lineWidth =
        grosor;

        ctx.lineCap =
        "round";

        ctx.strokeStyle =
        color;

        ctx.lineTo(
            e.offsetX,
            e.offsetY
        );

        ctx.stroke();

        ctx.beginPath();

        ctx.moveTo(
            e.offsetX,
            e.offsetY
        );
    }

    window.limpiarCanvas =
    function(){

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );
    };
}

// =======================
// MURO
// =======================

function guardarMensaje(){

    const texto =
    document.getElementById(
        "emocionTexto"
    ).value;

    if(texto===""){

        return;
    }

    const nota =
    document.createElement(
        "div"
    );

    nota.classList.add(
        "nota"
    );

    nota.innerHTML =
    texto;

    document.getElementById(
        "muro"
    ).appendChild(
        nota
    );

    document.getElementById(
        "emocionTexto"
    ).value = "";
}

// =======================
// COLORES
// =======================

function mostrarColor(color){

    const resultado =
    document.getElementById(
        "resultadoColor"
    );

    switch(color){

        case "rojo":

            resultado.innerHTML =
            "🔴 El rojo representa pasión, fuerza y energía.";
            break;

        case "azul":

            resultado.innerHTML =
            "🔵 El azul transmite tranquilidad y confianza.";
            break;

        case "amarillo":

            resultado.innerHTML =
            "🟡 El amarillo simboliza alegría y creatividad.";
            break;

        case "verde":

            resultado.innerHTML =
            "🟢 El verde representa esperanza y armonía.";
            break;
    }
}

// =======================
// REFLEXIONES
// =======================

const reflexiones = [

"El arte permite expresar lo que las palabras no pueden.",

"Cada obra refleja una parte de quien la crea.",

"La creatividad transforma emociones en experiencias.",

"El arte conecta personas de diferentes culturas.",

"La imaginación es el inicio de toda creación."

];

function reflexion(){

    const numero =

    Math.floor(

        Math.random()

        * reflexiones.length

    );

    document.getElementById(
        "reflexionTexto"
    ).innerHTML =

    reflexiones[numero];
}

// =======================
// MUSICA
// =======================

function musicaEmocion(){

    const emocion =

    document.getElementById(
        "emocionMusica"
    ).value;

    const resultado =

    document.getElementById(
        "resultadoMusica"
    );

    if(emocion==="feliz"){

        resultado.innerHTML =
        "😊 La música alegre suele utilizar ritmos rápidos y sonidos brillantes.";

    }

    else if(
        emocion==="triste"
    ){

        resultado.innerHTML =
        "😢 Las melodías suaves ayudan a expresar nostalgia y reflexión.";

    }

    else if(
        emocion==="calma"
    ){

        resultado.innerHTML =
        "😌 La música relajante transmite paz y equilibrio.";

    }

    else if(
        emocion==="energia"
    ){

        resultado.innerHTML =
        "⚡ Los ritmos intensos generan entusiasmo y motivación.";

    }
}

// =======================
// CERTIFICADO
// =======================

function descargarCertificado(){

    const nombre =

    document.getElementById(
        "nombreCertificado"
    ).textContent;

    const contenido =

`CERTIFICADO DE PARTICIPACIÓN

Se reconoce a:

${nombre}

Por participar en el proyecto:

LAS ARTES:
EXPRESIÓN DE LAS EMOCIONES HUMANAS

Centro de Estudios Tecnológicos No. 14

Grupo 21M6

"Toda emoción puede convertirse en arte."`;

    const archivo =

    new Blob(
        [contenido],
        {
            type:
            "text/plain"
        }
    );

    const enlace =

    document.createElement(
        "a"
    );

    enlace.href =

    URL.createObjectURL(
        archivo
    );

    enlace.download =

    "Certificado.txt";

    enlace.click();
}