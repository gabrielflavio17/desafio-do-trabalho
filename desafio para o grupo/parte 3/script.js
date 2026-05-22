
  todosPassos = document.querySelectorAll(".steps .step");
  todosPassos.forEach((elementoPasso) => {
    const numeroPasso = parseInt(elementoPasso.getAttribute("data-step"));
    elementoPasso.classList.remove("active", "done");
    if (numeroPasso === step) {
      elementoPasso.classList.add("active");
    } else if (numeroPasso < step) {
      elementoPasso.classList.add("done");
    }
  });

  const patientName = document.getElementById("patientName").value;
  const  = document.getElementById("patientPhone").value;
  const patientEmail = document.getElementById("patientEmail").value;
  const  = document.getElementById("patientCPF").value;
  const  = document.getElementById("doctor").value;
  const consultDate = document.getElementById("consultDate").value;
  const consultTime = document.getElementById("consultTime").value;
  const  = document.querySelector('input[name="consultType"]:checked');
  const consultType = consultTypeInput ? consultTypeInput.value : "Presencial";
  const specialtySelecionada = document.querySelector('input[name="specialty"]:checked');
  let specialty = "Não selecionada";
  if (specialtySelecionada) {
    specialty = specialtySelecionada.parentElement.innerText.trim();
  }

  document.getElementById("").innerText = patientName;
  document.getElementById("").innerText = patientPhone;
  document.getElementById("rev-email").innerText = patientEmail;
  document.getElementById("rev-cpf").innerText = patientCPF;
  document.getElementById("rev-specialty").innerText = specialty;
  document.getElementById("").innerText = doctor;
  document.getElementById("rev-type").innerText = consultType;
  document.getElementById("rev-date").innerText = consultDate;
  document.getElementById("rev-time").innerText = consultTime;
}

 finalizarAgendamento() {
  
  document.getElementById("appointmentForm").style.display = "none";
  
  
  document.getElementById("successMsg").style.display = "";
}

function resetForm() {
  document.getElementById("appointmentForm").reset();
  
  
  document.getElementById("successMsg").style.display = "none";
  
 
  document.getElementById("appointmentForm").style.display = "block";
  
  const  = document.querySelector(".user-name").innerText;
  const usuarioLogadoEmail = document.getElementById("patientEmail").value; 
  if(usuarioLogadoNome !== "Paciente") {
      document.getElementById("patientName").value = usuarioLogadoNome;
      document.getElementById("patientEmail").value = usuarioLogadoEmail;
  }
  
  goStep(1);
}

function mascaraTelefone(input) {
  let valor = input.value.replace(/\D/g, "");
   (valor.length > 11) valor = valor.slice(0, 11);
  
   (valor.length > 7) {
    input.value = `(${valor.slice(0, 2)}) ${valor.slice(2, 7)}-${valor.slice(7)}`;
  } else if (valor.length > 2) {
    input.value = `(${valor.slice(0, 2)}) ${valor.slice(2)}`;
  } else if (valor.length > 0) {
    input.value = `(${valor}`;
  } else {
    input.value = "";
  }
}

function mascaraCPF(input) {
  let valor = input.value.replace(/\D/g, "");
   (valor.length > 11) valor = valor.slice(0, 11);
  
  if (valor.length > 9) {
    input.value = `${valor.slice(0, 3)}.${valor.slice(3, 6)}.${valor.slice(6, 9)}-${valor.slice(9)}`;
  } else if (valor.length > 6) {
    input.value = `${valor.slice(0, 3)}.${valor.slice(3, 6)}.${valor.slice(6)}`;
  } else if (valor.length > 3) {
    input.value = `${valor.slice(0, 3)}.${valor.slice(3)}`;
  } else if (valor.length > 0) {
    input.value = `${valor}`;
  } else {
    input.value = "";
  }
}