function register(){
    const buttonElement = document.querySelector 
    ('.js-register-button');

    if(buttonElement.innerText === 'Register'){
        buttonElement.innerHTML = 'Registered';
    }else{
        buttonElement.innerHTML = 'Register';
    }

}