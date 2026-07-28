const form = document.getElementById("formReview");
const input = document.getElementById("nama");
const textarea = document.getElementById("komentar");
const isiReview = document.getElementById("IsiReview");

const reviews = [
    {
        id: 1,
        nama: "Andi Pratama",
        komentar: "Samsung Fold ini keren banget. Layarnya luas dan nyaman dipakai multitasking."
    },
    {
        id: 2,
        nama: "Rina Putri",
        komentar: "Packing rapi dan pengiriman cepat. Produknya sesuai deskripsi."
    },
];

function renderReview() {

    isiReview.innerHTML = "";

    reviews.forEach(function(review){

        const card = document.createElement("div");
        card.style.backgroundColor = "white";
        card.style.padding = "15px";
        card.style.marginBottom = "15px";
        card.style.borderRadius = "10px";
        card.style.boxShadow = "0 2px 5px rgba(0,0,0,0.2)";

        const nama = document.createElement("h4");
        nama.textContent = review.nama;

        const komentar = document.createElement("p");
        komentar.textContent = review.komentar;

        card.append(nama);
        card.append(komentar);

        isiReview.append(card);

    });

}

renderReview();

form.addEventListener("submit", function(event){

    event.preventDefault();

    const review = {
        nama: input.value,
        komentar: textarea.value
    };

    reviews.push(review);

    renderReview();

    input.value = "";
    textarea.value = "";

});