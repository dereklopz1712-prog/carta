const letraCompleta = `
        se que a veces es muy difícil entendernos, pero yo elijo hacerlo,
        porque quiero estar contigo, perdón por lo de hoy, yo te lo dije
        porque para mí eres única, por nada más, te quiero mucho y no me
        gusta estar mal contigo, perdón por ser un idiota, solo que este
        idiota te ama con todo su ser.

        tu eres única y aún no puedo creer que esté hablando contigo también.

        PERDÓN ❤️
`;

const letraDiv = document.getElementById("letra");
const boton = document.getElementById("btnSorpresa");

let index = 0;

function escribirLetra(){

    if(index < letraCompleta.length){

        letraDiv.textContent += letraCompleta[index];
        index++;

        setTimeout(escribirLetra,90);

    }else{

       boton.style.display = "block";

    }

}

escribirLetra();
