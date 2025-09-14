import formPost from "./formPostApi";

export class formValidator{
    constructor (formId){
        this.form = document.getElementById(formId);
        this.modal = document.querySelector(".modal");
        this.fields = {
            name: {
                element: document.getElementById("name"),
                errors: document.querySelector("#name + span"),
            },
            email: {
                element: document.getElementById("email"),
                errors: document.querySelectorAll('label[for="email"] span'),
            },
            message: {
                element: document.getElementById("message"),
            },
        };
        this.init();
    }

    init() {
        this.form.addEventListener("submit", (e) => this.handleSubmit(e));
    }

    handleSubmit(e){
        e.preventDefault();

        const isNameValid = this.validateName();
        const isEmailValid = this.validateEmail();
    
        if (isNameValid && isEmailValid){
            const formData = {
                name: this.fields.name.element.value.trim(),
                email: this.fields.email.element.value.trim(),
                message: this.fields.message.element.value.trim(),
            };

            const formSubmitter = new formPost("https://jsonplaceholder.typicode.com/posts");
            const res = formSubmitter.postData(formData)
            .then((result) => {
                if (result.success) {
                    this.form.reset();
                    this.closeForm();
                    this.showModal("Ваше сообщение успешно отправлено!");
                    return result.success;
                } else {
                    this.form.reset();
                    this.closeForm();
                    this.showModal("Не удалось отправить сообщение");
                    return result.message;
                }
            })
            .catch((error) => {
                return error;
            });
            return res;
        }
    }

    validateName(){
        const name = this.fields.name.element.value.trim();
        let isValid = name.length >= 10;
        
        if (!isValid){
            this.fields.name.errors.classList.add("active");
        }
        else {
            this.fields.name.errors.classList.remove("active");
        }

        return isValid;
    }

    validateEmail(){
        const email = this.fields.email.element.value.trim();
        let isValid = false;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)){
            this.fields.email.errors[1].classList.add("active");
        }
        else if (emailRegex.test(email)){
            this.fields.email.errors[1].classList.remove("active");
            this.fields.email.errors[0].classList.remove("active");
            isValid = true;
        }

        return isValid;
    }

    showModal(message){
        this.modal.querySelector("h3").innerHTML = message;
        this.modal.classList.add("modal_active");
    }

    closeForm(){
        this.form.classList.remove("form_active");
    }
}