/* Datos ficticios exclusivamente para la demostración. */
(function(){
  const names=['Valentina Rojas','Santiago Cabrera','Mariana Torres','Juan David Ortiz','Isabella Muñoz','Samuel Vargas','Luciana Herrera','Nicolás Ramírez','Gabriela Castro','Mateo Salazar','Laura Cárdenas','Andrés Pardo','Sofía Beltrán','Tomás Lozano','Juliana Rincón','Emiliano Gil','Manuela Peña','Daniela Suárez','Felipe Acosta','Antonella Reyes'];
  const professionals=['Dra. Laura Méndez','Dr. Andrés Silva','Dra. Paula Rojas'];
  const today=new Date(); const iso=(d)=>{const x=new Date(d);return new Date(x.getTime()-x.getTimezoneOffset()*60000).toISOString().slice(0,10)};
  const shift=(n)=>{const d=new Date();d.setDate(d.getDate()+n);return iso(d)};
  const patients=names.map((name,i)=>({id:'p'+(i+1),name,document:'10'+String(4837200+i*137).padStart(8,'0'),phone:'+57 300 000 '+String(1020+i).slice(-4),email:`paciente${i+1}@demo-dmo.co`,birth:`${String(4+i%23).padStart(2,'0')}/${String(1+i%12).padStart(2,'0')}/${1990+i%15}`,joined:shift(-100+i*3),professional:professionals[i%3],status:i<16?'Activo':i<18?'En pausa':'Finalizado',treatment:i<10?'Ortodoncia convencional':i<15?'Alineadores':'Retenedores'}));
  const appointments=Array.from({length:15},(_,i)=>({id:'a'+(i+1),patientId:patients[i%patients.length].id,professional:professionals[i%3],date:shift(i%3),time:['08:00','09:00','10:30','11:30','14:00','15:00','16:00'][i%7],duration:45,type:['Control ortodóntico','Valoración inicial','Ajuste de aparatología'][i%3],status:['Confirmada','Confirmada','Pendiente','Atendida','En atención'][i%5],notes:'Registro administrativo de demostración'}));
  const treatments=patients.slice(0,10).map((p,i)=>({id:'tr'+(i+1),patientId:p.id,professional:professionals[i%3],type:['Ortodoncia convencional','Ortodoncia estética','Alineadores','Ortodoncia interceptiva','Retenedores'][i%5],start:shift(-180+i*9),duration:18,value:[2800000,3600000,5200000][i%3],status:i<7?'Activo':i===7?'En seguimiento':'Pendiente',next:shift(i%2?5+i: -2+i),progress:25+i*6,notes:'Seguimiento administrativo de demostración'}));
  const followups=Array.from({length:15},(_,i)=>({id:'f'+(i+1),treatmentId:'tr'+(i%10+1),last:shift(-35+i),next:shift(i-5),status:i<3?'Vencido':i>12?'Completado':'Próximo',note:''}));
  const payments=Array.from({length:20},(_,i)=>({id:'pay'+(i+1),patientId:patients[i%10].id,treatmentId:'tr'+(i%10+1),date:shift(-i*2),amount:[180000,250000,320000,150000][i%4],method:['Transferencia','Tarjeta débito','Efectivo'][i%3],status:i%6===0?'Pendiente':'Pagado',concept:i%2?'Cuota mensual':'Control ortodóntico'}));
  const settings={clinic:'Clínica Dental Sonrisa Perfecta',address:'Calle 10 # 5-42, Neiva, Huila',phone:'+57 300 000 0000',email:'hola@demo-dmo.co',hours:'Lun–Vie, 8:00 a. m. – 6:00 p. m.',professionals};
  const interoperability={
    lastReview:shift(-12),
    clinicInfo:{nit:'900000000-1',cadena:'Organización demostrativa',representante:'Responsable administrativo ficticio',municipio:'Neiva, Huila'},
    checklist:[
      {id:'int1',title:'Identificar información institucional y sedes',status:'Completado',owner:'Administración',observation:'Datos básicos organizados en la configuración de la demo.',evidence:'Ficha institucional'},
      {id:'int2',title:'Inventariar profesionales y servicios',status:'En preparación',owner:'Dirección clínica',observation:'Faltan códigos y responsabilidades institucionales finales.',evidence:'Catálogos de demostración'},
      {id:'int3',title:'Revisar origen y finalidad de los datos',status:'Por validar',owner:'Privacidad / legal',observation:'Pendiente de validación jurídica y definición de responsables.',evidence:''},
      {id:'int4',title:'Organizar identificadores y catálogo de datos',status:'En preparación',owner:'Producto',observation:'Los ejemplos locales se encuentran identificados para futuras estructuras.',evidence:'Modelo demostrativo'},
      {id:'int5',title:'Validar requisitos técnicos vigentes aplicables',status:'Pendiente',owner:'Asesor externo',observation:'Requiere revisión normativa y técnica actualizada antes de declarar aplicabilidad.',evidence:''},
      {id:'int6',title:'Definir responsables y trazabilidad de intercambios',status:'Por validar',owner:'Dirección de tecnología',observation:'Pendiente de validar modelo operativo y auditabilidad.',evidence:''},
      {id:'int7',title:'Preparar pruebas con información sintética',status:'Preparado para revisión',owner:'Producto',observation:'Casos ficticios disponibles; aún no hay integración real.',evidence:'Datos demo'},
      {id:'int8',title:'Presentar declaración ante el Ministerio',status:'Pendiente',owner:'Responsable institucional',observation:'Pendiente de confirmación del procedimiento, alcance y autoridad vigente.',evidence:''}
    ],
    history:[
      {id:'ir1',date:shift(-12),author:'Camila Méndez',summary:'Inventario inicial y revisión de datos institucionales.',status:'Completado'},
      {id:'ir2',date:shift(-28),author:'Equipo DMO demo',summary:'Identificación de fuentes oficiales y asuntos pendientes.',status:'Por validar'}
    ]
  };
  const aiSuggestionReviews={};
  const clinicalNotes=[
    {id:'cn-demo-1',patientId:'p1',createdAt:new Date().toISOString(),author:'Dra. Laura Méndez',text:'Seguimiento administrativo registrado. Se mantienen las observaciones anteriores para planificación del próximo control.',images:[]},
    {id:'cn-demo-2',patientId:'p2',createdAt:new Date().toISOString(),author:'Dr. Andrés Silva',text:'Control anterior documentado. Revisar programación administrativa del siguiente control.',images:[]}
  ];
  window.DMO_SEED={version:1,patients,appointments,treatments,followups,payments,settings,clinicalNotes,interoperability,aiSuggestionReviews};
})();
