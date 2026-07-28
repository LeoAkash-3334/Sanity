const form=document.getElementById("appointmentForm");
const modal=document.getElementById("successModal");

form.addEventListener("submit",e=>{
e.preventDefault();

const appointment={
name:document.getElementById("name").value,
email:document.getElementById("email").value,
phone:document.getElementById("phone").value,
doctor:document.getElementById("doctor").value,
date:document.getElementById("date").value,
time:document.getElementById("time").value,
reason:document.getElementById("reason").value
};

localStorage.setItem("appointment",JSON.stringify(appointment));

modal.style.display="flex";

form.reset();
});

function closeModal(){
modal.style.display="none";
}