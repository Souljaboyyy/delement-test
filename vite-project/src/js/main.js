import { formValidator } from "./validation";

const body = document.querySelector("body");
const form = document.querySelector("#form");
const formOpenBtn = document.querySelector("#form-open-btn");
const overlay = document.querySelector(".modal-overlay");
const modal = document.querySelector(".modal");
const modalCloseBtn = document.querySelector(".close-modal");

formOpenBtn.addEventListener("click", openForm);
modalCloseBtn.addEventListener("click", closeModal);
document.addEventListener("DOMContentLoaded", validateForm);

overlay.addEventListener("click", (e) => {
    if (e.target === overlay){
        closeForm();
        
        if (!form.classList.contains("form_active") && modal.classList.contains("modal_active")){
            modal.classList.remove("modal_active");
        }
    }
});

function validateForm(){
    const validator = new formValidator("form");
}

function openForm(){
    form.classList.add("form_active");
    body.classList.add("stop-scroll");
    overlay.classList.add("modal-overlay_active");
}

function closeForm() {
    form.classList.remove("form_active");
    body.classList.remove("stop-scroll");
    overlay.classList.remove("modal-overlay_active");
}

function closeModal(){
    modal.classList.remove("modal_active");
    body.classList.remove("stop-scroll");
    overlay.classList.remove("modal-overlay_active");
}