const bookingForm = document.getElementById("booking-form");
const successMessage = document.getElementById("success-message");

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function saveAppointment(appointment) {
  const existing = JSON.parse(localStorage.getItem("appointments") || "[]");
  existing.push(appointment);
  localStorage.setItem("appointments", JSON.stringify(existing));
}

function validateForm(values) {
  if (!values.name || !values.phone || !values.service || !values.date || !values.time) {
    return false;
  }
  return true;
}

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const appointment = {
    name: bookingForm.name.value.trim(),
    phone: bookingForm.phone.value.trim(),
    service: bookingForm.service.value,
    date: bookingForm.date.value,
    time: bookingForm.time.value,
    notes: bookingForm.notes.value.trim(),
    createdAt: new Date().toISOString(),
  };

  if (!validateForm(appointment)) {
    successMessage.textContent = "Por favor, preencha todos os campos obrigatórios.";
    successMessage.style.color = "#ff6b6b";
    return;
  }

  saveAppointment(appointment);

  successMessage.style.color = "var(--primary)";
  successMessage.textContent = `Agendamento enviado! ${appointment.name}, seu horário em ${formatDate(appointment.date)} às ${appointment.time} foi registrado.`;

  bookingForm.reset();
});
