const search=document.getElementById("searchInput");
const filter=document.getElementById("filter");
const cards=document.querySelectorAll(".counselor-card");

function updateCards(){
    const keyword=search.value.toLowerCase();
    const type=filter.value;

    cards.forEach(card=>{
        const name=card.dataset.name.toLowerCase();
        const category=card.dataset.type;

        const matchesName=name.includes(keyword);
        const matchesCategory=type==="all" || category===type;

        card.style.display=(matchesName && matchesCategory)?"block":"none";
    });
}

search.addEventListener("keyup",updateCards);
filter.addEventListener("change",updateCards);