document.getElementById("boton").onclick = function () {

    document.getElementById("pantalla1").style.display = "none";
    document.getElementById("cargando").style.display = "block";

    let porcentaje = 0;

    let barra = setInterval(function () {

        porcentaje += 10;

        document.getElementById("porcentaje").innerHTML = porcentaje + "%";
        document.getElementById("progreso").style.width = porcentaje + "%";

        if (porcentaje >= 100) {

            clearInterval(barra);

            setTimeout(function () {

                document.getElementById("cargando").style.display = "none";
                document.getElementById("pantalla2").style.display = "block";

            }, 800);

        }

    }, 300);

}
document.getElementById("abrirCarta").onclick = function(){

    document.getElementById("pantalla2").style.display = "none";

    document.getElementById("pantalla3").style.display = "block";

        escribirCarta();

}
setInterval(function(){

    let emoji = document.createElement("div");

    emoji.className = "fruta";

    let lista = ["🍓"," ࣪ ⭒꩜.ᐟ","🎸","𝟕 𝟎 𝟕⊹","⋆˚࿔ nana 𝜗𝜚˚⋆"];

    emoji.innerHTML = lista[Math.floor(Math.random()*lista.length)];

    emoji.style.left = Math.random()*100 + "%";

    emoji.style.animationDuration = (4 + Math.random()*4) + "s";

    document.getElementById("lluvia").appendChild(emoji);

    setTimeout(function(){

        emoji.remove();

    },8000);

},700);

const carta = `Hola, Isa. 💜

Si llegaste hasta aquí, primero quiero decirte gracias por tomarte el tiempo de recorrer esta pequeña sorpresa que preparé para ti.

La verdad estuve pensando mucho qué podía regalarte. Al final decidí hacer algo diferente, algo hecho por mí, porque sentí que sería un detalle con mucho más significado.

Quiero que sepas que admiro mucho tu manera de ser. Tu amabilidad, tu sinceridad y ese carisma hacen que sea muy fácil apreciar a la persona que eres.

Espero que este cumpleaños sea uno de muchos momentos bonitos para ti. Que la pases increíble, que sigas cumpliendo muchísimos años más y que esta nueva etapa esté llena de alegrías.

Aunque no te lo diga muy seguido, eres una persona muy importante en mi vida y me siento muy afortunada de poder llamarte mi amiga.

Ojalá este pequeño regalo consiga sacarte una sonrisa.

💜 Feliz cumpleaños, Isa.🎸⋆⭒˚｡⋆`;

function escribirCarta(){

    let i = 0;

    const texto = document.getElementById("textoCarta");

    texto.innerHTML = "";

    let efecto = setInterval(function(){

        texto.innerHTML += carta.charAt(i);

        i++;

        if(i >= carta.length){

            clearInterval(efecto);

        }

    },30);

}

document.getElementById("ultimoDetalle").onclick = function(){

    document.getElementById("pantalla3").style.display = "none";

    document.getElementById("pantallaFinal").style.display = "block";

};