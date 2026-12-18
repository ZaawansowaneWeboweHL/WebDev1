const okno = document.getElementById("szczegoly");

okno.addEventListener("show.bs.modal", (e) => {
    const przycisk = e.relatedTarget;
    okno.querySelector(".modal-title").textContent = przycisk.dataset.nazwa;
    okno.querySelector(".modal-body").textContent = przycisk.dataset.opis;
});