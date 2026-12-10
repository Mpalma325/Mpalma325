function crearFormularioPremios() {
  var nominados = [
    'Choco', 'Chowder', 'Gerio', 'Rui', 'Rodo', 'Kuni', 'Maple',
    'Pepe / Nachochess', 'Marcelol', 'Natacha / Sgatach / Alexito Uwu', 'Benja'
  ];
  var categorias = [
    'Más fantasma',
    'Without manos pal LoL',
    'Más ordinario',
    'Premio Chowder (el más gordo)',
    'Más deportista',
    'Más porfiado',
    'Dr. Amor',
    'Espíritu ignaciano'
  ];

  var form = FormApp.create('🏆 Premios del grupo 2026');
  form.setDescription('Elige a un nominado por categoría. El que tenga más votos se lleva el oro 🥇, el segundo la plata 🥈 y el tercero el bronce 🥉.');
  form.setLimitOneResponsePerUser(true);   // un voto por persona (pide iniciar sesión en Google)
  form.setAllowResponseEdits(true);        // se puede cambiar el voto después
  form.setConfirmationMessage('¡Voto registrado! Nos vemos en la premiación 🏅');

  categorias.forEach(function (cat) {
    form.addMultipleChoiceItem()
      .setTitle(cat)
      .setChoiceValues(nominados)
      .setRequired(true);
  });

  Logger.log('Link para votar: ' + form.getPublishedUrl());
  Logger.log('Link para editar y ver resultados: ' + form.getEditUrl());
}
