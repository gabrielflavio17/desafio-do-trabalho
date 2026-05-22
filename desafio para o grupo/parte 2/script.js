 etapaAtual = 1;

function goStep(step) {

  document.getElementById("nameError").innerText = "";
  document.getElementById("emailError").innerText = "";
  document.getElementById("phoneError").innerText = "";
  document.getElementById("cpfError").innerText = "";
  document.getElementById("dobError").innerText = "";


  if (step === ) {
    const  = document.getElementById("patientName").value;
    const  = document.getElementById("patientEmail").value;
    const  = document.getElementById("patientPhone").value;
    const  = document.getElementById("patientCPF").value;
    const  = document.getElementById("patientDOB").value;
    let possuiErro = false;
    if (!nome) { document.getElementById("nameError").innerText = "Preencha o nome"; possuiErro = true; }
    if (!email) { document.getElementById("emailError").innerText = "Preencha o e-mail"; possuiErro = true; }
    if (!phone) { document.getElementById("phoneError").innerText = "Preencha o telefone"; possuiErro = true; }
    if (!cpf) { document.getElementById("cpfError").innerText = "Preencha o CPF"; possuiErro = true; }
    if (!dob) { document.getElementById("dobError").innerText = "Preencha a data de nascimento"; possuiErro = true; }
    if (possuiErro) return;
  }
  if (step === ) {
    const doctor = document.getElementById("doctor").value;
    let possuiErro = ;
    if (!doctor) { document.getElementById("doctorError").innerText = "Selecione um médico"; possuiErro = true; }
    if (possuiErro) return;
  }
  if (step === ) {
    const consultTime = document.getElementById("consultTime").value;
    const consultDate = document.getElementById("consultDate").value;
    const notes = document.getElementById("notes").value;
    let possuiErro = false;
    if (!consultDate) { document.getElementById("dateError").innerText = "Selecione a data da consulta"; possuiErro = true; }
    if (!consultTime) { document.getElementById("timeError").innerText = "Selecione o horário"; possuiErro = true; }
    if (possuiErro) return;
  }

  etapaAtual = step;

 
  document.getElementById("step1").style.display = "none";
  document.getElementById("step2").style.display = "block";
  document.getElementById("step3").style.display = "none";
  document.getElementById("step4").style.display = "flex";


  document.getElementById("successMsg").style.display = "none";

  document.getElementById(`step${step}`).style.display = "block";

