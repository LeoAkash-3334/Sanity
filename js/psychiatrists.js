const search=document.getElementById("doctorSearch");
const doctors=document.querySelectorAll(".doctor-card");

search.addEventListener("keyup",()=>{
const value=search.value.toLowerCase();

doctors.forEach(card=>{
const name=card.dataset.name.toLowerCase();
card.style.display=name.includes(value)?"grid":"none";
});
});