// Buscamos el formulario y los mensajes en el HTML.
const taskForm = document.querySelector('#taskForm');
const errorMessage = document.querySelector('#errorMessage');
const successMessage = document.querySelector('#successMessage');

// Devuelve un error, o un texto vacío si todo está bien.
function validFormFieldInput(data) {
  if (data.name === '') {
    return 'Ingresa el nombre de la tarea.';
  }
  if (data.description === '') {
    return 'Ingresa la descripción de la tarea.';
  }
  if (data.assignedTo === '') {
    return 'Ingresa el nombre de la persona asignada.';
  }
  if (data.dueDate === '' || !document.querySelector('#newTaskDueDateInput').validity.valid) {
    return 'Selecciona una fecha de entrega válida.';
  }
  if (data.status === '') {
    return 'Selecciona el estado de la tarea.';
  }
  return '';
}

taskForm.addEventListener('submit', function (event) {
  // Evita que la página se recargue al enviar el formulario.
  event.preventDefault();

  // trim() permite detectar un campo que solo tiene espacios.
  const data = {
    name: document.querySelector('#newTaskNameInput').value.trim(),
    description: document.querySelector('#newTaskDescriptionInput').value.trim(),
    assignedTo: document.querySelector('#newTaskAssignedToInput').value.trim(),
    dueDate: document.querySelector('#newTaskDueDateInput').value,
    status: document.querySelector('#newTaskStatusInput').value
  };

  console.log('Datos del formulario:', data);
  const error = validFormFieldInput(data);

  if (error !== '') {
    errorMessage.textContent = error;
    errorMessage.hidden = false;
    successMessage.hidden = true;
  } else {
    errorMessage.textContent = '';
    errorMessage.hidden = true;
    successMessage.hidden = false;
  }
});
