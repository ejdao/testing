import { AuditoriaRes } from "./types";

export const mockAuditorias: AuditoriaRes[] = [
  {
    id: 1,
    fechaCreacion: "2026-03-01T08:30:00",
    usuario: { id: 1, cedula: "001-1234567-8", nombreCompleto: "Dr. Carlos Martinez" },
    paciente: { id: 1, numeroDoc: "101-0001111-1", nombreCompleto: "Juan Perez" },
    resumenClinico: "Paciente masculino de 45 años acude a evaluacion de rutina. Se realiza examen fisico completo encontrando parametros vitales dentro de rangos normales. Se solicitan examenes de laboratorio de control y se programa seguimiento en 30 dias."
  },
  {
    id: 2,
    fechaCreacion: "2026-03-01T09:15:00",
    usuario: { id: 1, cedula: "001-1234567-8", nombreCompleto: "Dr. Carlos Martinez" },
    paciente: { id: 2, numeroDoc: "102-0002222-2", nombreCompleto: "Maria Garcia" },
    resumenClinico: "Consulta general por sintomas respiratorios leves. Se indica tratamiento sintomatico con antihistaminicos y descongestionantes. Se recomienda hidratacion adecuada y reposo relativo."
  },
  {
    id: 3,
    fechaCreacion: "2026-03-02T10:00:00",
    usuario: { id: 2, cedula: "002-9876543-1", nombreCompleto: "Dra. Ana Rodriguez" },
    paciente: { id: 3, numeroDoc: "103-0003333-3", nombreCompleto: "Pedro Sanchez" },
    resumenClinico: "Seguimiento postoperatorio de cirugia abdominal realizada hace 15 dias. Herida quirurgica con adecuada cicatrizacion, sin signos de infeccion. Se retiran puntos de sutura y se autoriza actividad fisica progresiva."
  },
  {
    id: 4,
    fechaCreacion: "2026-03-02T11:30:00",
    usuario: { id: 2, cedula: "002-9876543-1", nombreCompleto: "Dra. Ana Rodriguez" },
    paciente: { id: 1, numeroDoc: "101-0001111-1", nombreCompleto: "Juan Perez" },
    resumenClinico: "Segunda opinion solicitada por paciente para valoracion de resultados de estudios imagenologicos. Se revisan resonancias magneticas y se confirma diagnostico previo. Se recomienda continuar con plan terapeutico establecido."
  },
  {
    id: 5,
    fechaCreacion: "2026-03-03T08:00:00",
    usuario: { id: 3, cedula: "003-5555555-5", nombreCompleto: "Dr. Luis Fernandez" },
    paciente: { id: 4, numeroDoc: "104-0004444-4", nombreCompleto: "Carmen Lopez" },
    resumenClinico: "Evaluacion inicial de paciente femenina de 62 años con antecedentes de hipertension arterial y diabetes mellitus tipo 2. Se ajusta esquema de medicacion antihipertensiva y se solicita hemoglobina glicosilada."
  },
  {
    id: 6,
    fechaCreacion: "2026-03-03T14:45:00",
    usuario: { id: 1, cedula: "001-1234567-8", nombreCompleto: "Dr. Carlos Martinez" },
    paciente: { id: 5, numeroDoc: "105-0005555-5", nombreCompleto: "Roberto Diaz" },
    resumenClinico: "Control mensual de paciente con insuficiencia cardiaca congestiva en tratamiento. Clase funcional estable NYHA II. Se mantiene esquema terapeutico actual y se cita a control ecocardiografico en 3 meses."
  },
  {
    id: 7,
    fechaCreacion: "2026-03-04T09:30:00",
    usuario: { id: 2, cedula: "002-9876543-1", nombreCompleto: "Dra. Ana Rodriguez" },
    paciente: { id: 6, numeroDoc: "106-0006666-6", nombreCompleto: "Sofia Morales" },
    resumenClinico: "Revision de estudios de laboratorio que muestran perfil lipidico alterado con LDL elevado. Se inicia tratamiento con estatinas y se dan indicaciones sobre modificacion de habitos alimenticios."
  },
  {
    id: 8,
    fechaCreacion: "2026-03-05T07:15:00",
    usuario: { id: 3, cedula: "003-5555555-5", nombreCompleto: "Dr. Luis Fernandez" },
    paciente: { id: 7, numeroDoc: "107-0007777-7", nombreCompleto: "Miguel Torres" },
    resumenClinico: "Urgencia medica por dolor toracico de inicio subito. Se realiza electrocardiograma y enzimas cardiacas con resultados negativos para sindrome coronario agudo. Se diagnostica costocondritis y se indica manejo con antiinflamatorios."
  },
  {
    id: 9,
    fechaCreacion: "2026-03-05T16:00:00",
    usuario: { id: 1, cedula: "001-1234567-8", nombreCompleto: "Dr. Carlos Martinez" },
    paciente: { id: 8, numeroDoc: "108-0008888-8", nombreCompleto: "Elena Ruiz" },
    resumenClinico: "Consulta especializada por cefaleas cronicas recurrentes. Se realiza historia clinica detallada identificando patron de migrana sin aura. Se inicia profilaxis con betabloqueadores y se indica manejo abortivo con triptanes."
  },
  {
    id: 10,
    fechaCreacion: "2026-03-06T10:30:00",
    usuario: { id: 2, cedula: "002-9876543-1", nombreCompleto: "Dra. Ana Rodriguez" },
    paciente: { id: 3, numeroDoc: "103-0003333-3", nombreCompleto: "Pedro Sanchez" },
    resumenClinico: "Control postoperatorio final. Paciente refiere evolucion satisfactoria sin complicaciones. Se da de alta definitiva del servicio de cirugia y se refiere a medicina general para seguimiento de rutina."
  },
  {
    id: 11,
    fechaCreacion: "2026-03-07T08:45:00",
    usuario: { id: 4, cedula: "004-7777777-7", nombreCompleto: "Dra. Patricia Vega" },
    paciente: { id: 9, numeroDoc: "109-0009999-9", nombreCompleto: "Andres Gomez" },
    resumenClinico: "Primera consulta de paciente masculino de 28 años que acude por cuadro de ansiedad generalizada. Se realiza evaluacion psiquiatrica inicial y se inicia tratamiento con ISRS a dosis bajas con plan de titulacion gradual."
  },
  {
    id: 12,
    fechaCreacion: "2026-03-07T11:00:00",
    usuario: { id: 4, cedula: "004-7777777-7", nombreCompleto: "Dra. Patricia Vega" },
    paciente: { id: 10, numeroDoc: "110-0010101-0", nombreCompleto: "Laura Mendez" },
    resumenClinico: "Evaluacion pediatrica de nina de 5 años con esquema de vacunacion incompleto. Se administran vacunas pendientes y se actualiza carnet de vacunacion. Se programa siguiente cita para completar esquema."
  },
  {
    id: 13,
    fechaCreacion: "2026-03-08T09:00:00",
    usuario: { id: 1, cedula: "001-1234567-8", nombreCompleto: "Dr. Carlos Martinez" },
    paciente: { id: 2, numeroDoc: "102-0002222-2", nombreCompleto: "Maria Garcia" },
    resumenClinico: "Seguimiento de cuadro respiratorio. Paciente con mejoria significativa de sintomas. Se suspende tratamiento sintomatico y se dan indicaciones de alarma para reconsulta si hay empeoramiento."
  },
  {
    id: 14,
    fechaCreacion: "2026-03-08T15:30:00",
    usuario: { id: 3, cedula: "003-5555555-5", nombreCompleto: "Dr. Luis Fernandez" },
    paciente: { id: 11, numeroDoc: "111-0011111-1", nombreCompleto: "Diego Herrera" },
    resumenClinico: "Consulta de emergencia por reaccion alergica cutanea posterior a ingesta de mariscos. Se administra antihistaminico parenteral y corticoides con buena respuesta. Se indica evitar alergeno identificado y portar epinefrina autoinyectable."
  },
  {
    id: 15,
    fechaCreacion: "2026-03-09T10:15:00",
    usuario: { id: 2, cedula: "002-9876543-1", nombreCompleto: "Dra. Ana Rodriguez" },
    paciente: { id: 12, numeroDoc: "112-0012121-2", nombreCompleto: "Isabel Castro" },
    resumenClinico: "Revision anual de salud en paciente femenina de 55 años. Se solicita mamografia de screening, citologia cervical y densitometria osea por antecedentes familiares de osteoporosis. Examen fisico sin hallazgos patologicos."
  },
  {
    id: 16,
    fechaCreacion: "2026-03-10T08:30:00",
    usuario: { id: 4, cedula: "004-7777777-7", nombreCompleto: "Dra. Patricia Vega" },
    paciente: { id: 4, numeroDoc: "104-0004444-4", nombreCompleto: "Carmen Lopez" },
    resumenClinico: "Control de seguimiento de paciente diabetica. Glicemias capilares en rango aceptable. Se refuerzan medidas de cuidado de pies y se programa evaluacion oftalmologica de control para descartar retinopatia."
  },
  {
    id: 17,
    fechaCreacion: "2026-03-10T14:00:00",
    usuario: { id: 1, cedula: "001-1234567-8", nombreCompleto: "Dr. Carlos Martinez" },
    paciente: { id: 13, numeroDoc: "113-0013131-3", nombreCompleto: "Fernando Ortiz" },
    resumenClinico: "Evaluacion completa de paciente con multiples factores de riesgo cardiovascular. Se calcula score de riesgo y se establecen metas terapeuticas individualizadas. Se inicia estatina de alta intensidad y se refuerzan cambios en estilo de vida."
  },
  {
    id: 18,
    fechaCreacion: "2026-03-11T09:45:00",
    usuario: { id: 3, cedula: "003-5555555-5", nombreCompleto: "Dr. Luis Fernandez" },
    paciente: { id: 14, numeroDoc: "114-0014141-4", nombreCompleto: "Rosa Jimenez" },
    resumenClinico: "Consulta de rutina en paciente con hipotiroidismo en tratamiento sustitutivo. TSH en rango normal. Se mantiene dosis actual de levotiroxina y se cita a control semestral con nuevos examenes de funcion tiroidea."
  },
  {
    id: 19,
    fechaCreacion: "2026-03-12T11:30:00",
    usuario: { id: 2, cedula: "002-9876543-1", nombreCompleto: "Dra. Ana Rodriguez" },
    paciente: { id: 15, numeroDoc: "115-0015151-5", nombreCompleto: "Alberto Ramirez" },
    resumenClinico: "Seguimiento mensual de paciente con enfermedad pulmonar obstructiva cronica. Espirometria muestra estabilidad de funcion pulmonar. Se optimiza tecnica inhalatoria y se refuerza importancia de vacunacion antigripal."
  },
  {
    id: 20,
    fechaCreacion: "2026-03-12T16:45:00",
    usuario: { id: 4, cedula: "004-7777777-7", nombreCompleto: "Dra. Patricia Vega" },
    paciente: { id: 1, numeroDoc: "101-0001111-1", nombreCompleto: "Juan Perez" },
    resumenClinico: "Interconsulta solicitada por medicina interna para valoracion de sintomas depresivos en paciente con enfermedad cronica. Se diagnostica trastorno adaptativo con animo depresivo y se inicia psicoterapia breve con seguimiento psiquiatrico."
  },
  {
    id: 21,
    fechaCreacion: "2026-03-13T08:15:00",
    usuario: { id: 1, cedula: "001-1234567-8", nombreCompleto: "Dr. Carlos Martinez" },
    paciente: { id: 16, numeroDoc: "116-0016161-6", nombreCompleto: "Patricia Vargas" },
    resumenClinico: "Nueva paciente referida para manejo de fibromialgia. Se realiza evaluacion integral del dolor cronico y se establece plan multimodal incluyendo farmacoterapia, fisioterapia y tecnicas de relajacion."
  },
  {
    id: 22,
    fechaCreacion: "2026-03-13T10:30:00",
    usuario: { id: 2, cedula: "002-9876543-1", nombreCompleto: "Dra. Ana Rodriguez" },
    paciente: { id: 17, numeroDoc: "117-0017171-7", nombreCompleto: "Ricardo Navarro" },
    resumenClinico: "Consulta por lumbalgia aguda de 48 horas de evolucion. Examen neurologico sin deficits. Se indica reposo relativo, analgesia y relajante muscular. Se dan senales de alarma para acudir a urgencias."
  },
  {
    id: 23,
    fechaCreacion: "2026-03-14T09:00:00",
    usuario: { id: 3, cedula: "003-5555555-5", nombreCompleto: "Dr. Luis Fernandez" },
    paciente: { id: 18, numeroDoc: "118-0018181-8", nombreCompleto: "Lucia Paredes" },
    resumenClinico: "Control prenatal de embarazo de 28 semanas sin complicaciones. Se solicitan examenes de tercer trimestre y se programa ecografia de crecimiento fetal. Se refuerzan signos de alarma obstetricos."
  },
  {
    id: 24,
    fechaCreacion: "2026-03-14T14:30:00",
    usuario: { id: 4, cedula: "004-7777777-7", nombreCompleto: "Dra. Patricia Vega" },
    paciente: { id: 19, numeroDoc: "119-0019191-9", nombreCompleto: "Oscar Delgado" },
    resumenClinico: "Seguimiento de paciente con trastorno bipolar tipo I en fase eutimica. Niveles de litio en rango terapeutico. Se mantiene esquema farmacologico actual y se programa cita de control en 8 semanas."
  },
  {
    id: 25,
    fechaCreacion: "2026-03-15T08:00:00",
    usuario: { id: 1, cedula: "001-1234567-8", nombreCompleto: "Dr. Carlos Martinez" },
    paciente: { id: 20, numeroDoc: "120-0020202-0", nombreCompleto: "Gabriela Soto" },
    resumenClinico: "Evaluacion preoperatoria para cirugia electiva de colecistectomia laparoscopica. Riesgo quirurgico bajo segun clasificacion ASA. Se autoriza procedimiento y se dan indicaciones preoperatorias detalladas al paciente."
  }
];
