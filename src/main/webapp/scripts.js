/**
 * 
 */

class examenes {
	constructor(asignatura, descripcion, duracion, fecha) {

		this.idExamen = this.crearId();
		this.asignatura = asignatura;
		this.descripcion = descripcion;
		this.duracion = duracion;
		this.fecha = fecha;
		this.aprobados = 0;
		this.suspendidos = 0;
	}

	crearId() {
		// Si la lista está vacía
		if (listaExamenes.length === 0) {
			return 1;
		}
		// Busca huecos en los IDs
		for (let i = 1; i <= listaExamenes.length; i++) {
			let existe = false;
			// Recorre la lista comprobando si el ID existe
			for (let j = 0; j < listaExamenes.length; j++) {

				if (listaExamenes[j].idExamen === i) {
					existe = true;
					break;
				}
			}
			// Si no existe, reutiliza ese ID
			if (!existe) {
				return i;
			}
		}
	}

	formatearFechaNacimiento() {
		let texto = "";
		texto += this.fecha.getDate();
		texto += "/";
		texto += this.fecha.getMonth() + 1;
		texto += "/";
		texto += this.fecha.getFullYear();
		return texto
		//o return this.fechaNacimiento.toLocaleDateString('es-ES');
	}
}



const listaExamenes = [];

function agregarExamen() {
	const asignatura = document.getElementById("asignatura").value;
	const descripcion = document.getElementById("descripcion").value;
	const duracion = document.getElementById("duracion").value;
	const fecha = new Date(document.getElementById("fecha").value);

	const nuevoExamen = new examenes(asignatura, descripcion, duracion, fecha);
	listaExamenes.push(nuevoExamen);
	escribirTablaExamenes();
}

function escribirTablaExamenes() {
	const cuerpoTabla = document.getElementById("cuerpoTabla");
	cuerpoTabla.innerHTML = '';

	listaExamenes.forEach((examene, index) => {
		const linea = document.createElement("tr");

		const celdaAsignatura = document.createElement("td");
		celdaAsignatura.innerText = examene.asignatura;
		linea.appendChild(celdaAsignatura);
		const celdaDescripcion = document.createElement("td");
		celdaDescripcion.innerText = examene.descripcion;
		linea.appendChild(celdaDescripcion);
		const celdaDuracion = document.createElement("td");
		celdaDuracion.innerText = examene.duracion;
		linea.appendChild(celdaDuracion);
		const celdaFecha = document.createElement("td");
		celdaFecha.innerText = examene.fecha;
		linea.appendChild(celdaFecha);
		const celdaAprobados = document.createElement("td");
		celdaAprobados.innerText = examene.aprobados;
		linea.appendChild(celdaAprobados);
		const celdaSuspensos = document.createElement("td");
		celdaSuspensos.innerText = examene.suspendidos;
		linea.appendChild(celdaSuspensos);
		//botones
		const celdaBotones = document.createElement("td");

		const btnModificarSuspensos = document.createElement('button');
		btnModificarSuspensos.innerText = "Mod.Suspensos";
		btnModificarSuspensos.dataset.index = listaExamenes.indexOf(examene); // Uso de dataset para identificar la mascota
		//btnModificarSuspensos.addEventListener('click', function(e) {
			//listaExamenes[e.target.dataset.index].actualizarRevision();
			//filtro(opcion);

		//});
		celdaBotones.appendChild(btnModificarSuspensos);
		
		const btnModificarAprobados = document.createElement('button');
		btnModificarAprobados.innerText = "Mod.Aprovados";
		btnModificarAprobados.dataset.index = listaExamenes.indexOf(examene); // Uso de dataset para identificar la mascota
		//btnModificarAprobados.addEventListener('click', function(e) {
			//listaExamenes[e.target.dataset.index].actualizarRevision();
			//filtro(opcion);

		//});
		celdaBotones.appendChild(btnModificarAprobados);
		
		const btnEliminar = document.createElement('button');
		btnEliminar.innerText = "Eliminar";
		btnEliminar.dataset.index = listaExamenes.indexOf(examene); // Uso de dataset para identificar la mascota
		//btnEliminar.addEventListener('click', function(e) {
			//listaExamenes[e.target.dataset.index].actualizarRevision();
			//filtro(opcion);

		//});
		celdaBotones.appendChild(btnEliminar);


/**
// 5. Celda de Acciones 
		const tdAcciones = document.createElement('td');
	    // Botón Renovar
	    const btnRenovar = document.createElement('button');
		btnRenovar.innerText = "Renovar [Rev]";
		btnRenovar.dataset.index = listaMascotas.indexOf(mascota); // Uso de dataset para identificar la mascota
		btnRenovar.addEventListener('click', function(e){
			listaMascotas[e.target.dataset.index].actualizarRevision();
			filtro(opcion);

		});
		tdAcciones.appendChild(btnRenovar);
	    // Botón Eliminar
	    const btnEliminar = document.createElement('button');
	    btnEliminar.innerText = "Eliminar [X]";
		btnEliminar.dataset.index = listaMascotas.indexOf(mascota); // Uso de dataset para identificar la mascota
		btnEliminar.addEventListener('click', function(e){
				listaMascotas.splice(e.target.dataset.index,1);
				filtro(opcion);
			});
		tdAcciones.appendChild(btnEliminar);
	    fila.appendChild(tdAcciones);
 */

		linea.appendChild(celdaBotones);
		cuerpoTabla.appendChild(linea);
	})
}



