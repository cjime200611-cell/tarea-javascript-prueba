let estudiantes = [
    { nombre: 'Maria', apellidos: 'Mora Perez', nota: 90 },
    { nombre: 'Pedro', apellidos: 'Sibaja Lopez', nota: 60 },
    { nombre: 'Marco', apellidos: 'Rojas Castro', nota: 78 }
];

document.addEventListener('DOMContentLoaded', function () {
    mostrarRegistro();
});

function cargarRegistro() {
    const estudiantesGuardadas = localStorage.getItem('estudiantes')
    if (estudiantesGuardadas) {
        estudiantes = JSON.parse(estudiantesGuardadas);
    }
}

function guardarRegistro() {
    localStorage.setItem('estudiantes', JSON.stringify(estudiantes));
}

cargarRegistro();

function mostrarRegistro() {
    let lista = document.getElementById('listaEstudiantes')
    let encabezado = document.getElementById("encabezadosTabla");
    let cuerpo = document.getElementById("cuerpoTabla");
    let resumen = document.getElementById('resumen');

    encabezado.innerHTML = '';
    cuerpo.innerHTML = '';
    if (estudiantes.length == 0) {
        lista.innerHTML = 'Aun no hay registros agregados, agrega una';
    } else {
        encabezado.innerHTML = '<tr><th>Nombre</th><th>Apellidos</th><th>Nota</th><th>Eliminar</th></tr>';
        let stringEstudiantes = "";
        for (let i = 0; i < estudiantes.length; i++) {
            stringEstudiantes += `<tr><td>${estudiantes[i].nombre}</td><td>${estudiantes[i].apellidos}</td><td>${estudiantes[i].nota}</td><td><button onclick="eliminarRegistro(${i})">Eliminar</button></td></tr>`
        }
        cuerpo.innerHTML = stringEstudiantes;
    }
    
    let suma = 0;
    let mayor = estudiantes[0];
    let menor = estudiantes[0];

    for (let i = 0; i < estudiantes.length; i++) {
        suma += estudiantes[i].nota;
        
        if (estudiantes[i].nota > mayor.nota) {
            mayor = estudiantes[i]; //Busca si hay uno mayor a la posición cero
        }

        if (estudiantes[i].nota < menor.nota) {
            menor = estudiantes[i]; //Busca si hay uno menor a la posición cero
        }
    }
    let promedio = suma / (estudiantes.length);
    resumen.innerHTML = `Resumen: <br> Nota mas alta: ${mayor.nombre} - ${mayor.nota} <br> Promedio: ${promedio} <br> Nota mas baja: ${menor.nombre} - ${menor.nota}`;
}

function registrarEstudiante() {
    event.preventDefault(); //Evitar que recargue
    const divMensajes = document.getElementById('mensajesUsuario');
    const nombreEstudiante = document.getElementById('nombreEstudiante');
    const apellidosEstudiante = document.getElementById('apellidoEstudiante');
    const notaEstudiante = Number(document.getElementById('notaEstudiante'));

    divMensajes.innerHTML = '';
    //Para el programador
    if (nombreEstudiante === null || apellidosEstudiante === null || divMensajes === null) {
        console.log('No se encuentra uno de los ID');
    } else {
        //Para evitar espacios vacios
        if (nombreEstudiante.value == '') {
            divMensajes.innerHTML = "El nombre del estudiante está en blanco";
            return;
        } else if (apellidosEstudiante.value == '') {
            divMensajes.innerHTML = "Los apellidos del estudiante están en blanco";
            return;
        } else if (notaEstudiante.value == '') {
            divMensajes.innerHTML = "Debes colocar la nota";
            return;
        }
    };

    if (nombreEstudiante.value.length < 3 || nombreEstudiante.value.length > 50) {
        divMensajes.innerHTML = "No cumple con la longitud solicitada";
        return;
    } else if (apellidosEstudiante.value.length < 10 || apellidosEstudiante.value.length > 50) {
        divMensajes.innerHTML = "No cumple con la longitud solicitada";
        return;
    } else if (notaEstudiante < 0 || notaEstudiante > 100) {
        divMensajes.innerHTML = "No cumple con el sistema de notas establecido";
        return;
    };

    let estudiante = {
        nombre: `${nombreEstudiante.value}`,
        apellidos: `${apellidosEstudiante.value}`,
        nota: `${notaEstudiante.value}`
    };

    //Lo guarde al arreglo
    estudiantes.push(estudiante);
    guardarRegistro();

    nombreEstudiante.value = '';
    apellidosEstudiante.value = '';
    notaEstudiante.value = '';
    divMensajes.innerHTML = 'El estudiante fue registrado correctamente';

    setTimeout(function () {
        window.location.href = 'index.html';
    }, 2000);
}

function eliminarRegistro(indice) {
    if (confirm(`¿Estas seguro que desea eliminar la tarea "${estudiantes[indice].nombre}"?`)) {
        estudiantes.splice(indice, 1);  //Permite eliminar un objeto de la lista, ocupa dos valores
        guardarRegistro();
        mostrarRegistro();
    }
}