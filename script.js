let grupo1 = 0;
let grupo2 = 0;
let grupo3 = 0;
let grupo4 = 0;

function distri(){
    let min = 1;
    let max = 100;
    let dif = max - min;
    let aleato = Math.random()
    let num = min + Math.trunc(dif * aleato)

    if(num < 25){
        grupo1++;
        let mostrar = document.getElementById('grupos');
        mostrar.innerHTML = `<p>Grupo 1: ${grupo1}</p>
                            <p>Grupo 2: ${grupo2}</p>
                            <p>Grupo 3: ${grupo3}</p>
                            <p>Grupo 4: ${grupo4}</p>`;
    }else if(num > 25 && num < 50){
        grupo2++;
        let mostrar = document.getElementById('grupos');
        mostrar.innerHTML = `<p>Grupo 1: ${grupo1}</p>
                            <p>Grupo 2: ${grupo2}</p>
                            <p>Grupo 3: ${grupo3}</p>
                            <p>Grupo 4: ${grupo4}</p>`;
    }else if(num > 50 && num < 75){
        grupo3++;
        let mostrar = document.getElementById('grupos');
        mostrar.innerHTML = `<p>Grupo 1: ${grupo1}</p>
                            <p>Grupo 2: ${grupo2}</p>
                            <p>Grupo 3: ${grupo3}</p>
                            <p>Grupo 4: ${grupo4}</p>`;
    }else if(num > 75 && num < 100){
        grupo4++;
        let mostrar = document.getElementById('grupos');
        mostrar.innerHTML = `<p>Grupo 1: ${grupo1}</p>
                            <p>Grupo 2: ${grupo2}</p>
                            <p>Grupo 3: ${grupo3}</p>
                            <p>Grupo 4: ${grupo4}</p>`;
    }

    if(grupo1 == 10){
        alert("grupo 1 ganhou!!!!!")
    }else if(grupo2 == 10){
        alert("grupo 2 ganhou!!!!!")
    }else if(grupo3 == 10){
        alert("grupo 3 ganhou!!!!!")
    }else if(grupo4 == 10){
        alert("grupo 4 ganhou!!!!!")
    }
}
