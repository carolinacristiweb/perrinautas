// Objeto para almacenar las actividades por fecha (formato 'YYYY-MM-DD')
const actividades = {
    '2025-06-05': 'Reunión de equipo',
    '2025-06-12': 'Evento social',
    '2025-06-20': 'Entrega de proyecto',
    '2025-06-28': 'Curso online'
};

let fechaActual = new Date(); // Fecha inicial: mes actual

// Nombres de los días de la semana
const diasSemana = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

// Nombres de los meses
const meses = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

// Función principal para generar el calendario
function generarCalendario(fecha) {
    const calendario = document.getElementById('calendario');
    calendario.innerHTML = ''; // Limpiar calendario
    const mesAnio = document.getElementById('mes-anio');

    const year = fecha.getFullYear();
    const month = fecha.getMonth();

    mesAnio.textContent = `${meses[month]} ${year}`;

    const primerDia = new Date(year, month, 1);
    const ultimoDia = new Date(year, month + 1, 0)
}