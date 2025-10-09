const API = `https://serverchat-df6p.onrender.com/users`

async function loginFunction() {
    try {
        const data = await fetch(API)
        const users = await data.json()
        console.log(users);

        let email_numberInput = document.querySelector(`.emailInput`)
        let passwordInput = document.querySelector(`.passwordInput`)
        let loginBtn = document.querySelector(`.loginBtn`)

        loginBtn.addEventListener(`click`, () => {
            let email_numberValue = email_numberInput.value
            let passwordValue = passwordInput.value

            let findUser = users.find(user => email_numberValue === user.gmail || email_numberValue === user.number)
            console.log(findUser);

            if (findUser) {
                if (passwordValue === findUser.password) {
                    console.log(`Успешный вход`);

                    localStorage.setItem(`currentUser`, JSON.stringify(findUser))
                    let user = JSON.parse(localStorage.getItem(`currentUser`))
                    console.log(user);


                    
                    passwordInput.value = ''
                    email_numberInput.value = ''
                    loginBtn.innerHTML = `<div class="loader"></div>`
                    loginBtn.style.background = `#0088cc90`

                    setTimeout(() => {
                        window.location.href = `../chat.html`
                        loginBtn.innerHTML = `Login`
                        loginBtn.style.background = `#0088cc`

                    }, 2500);
                } else {
                    console.log(`Неправильный пароль`);

                    passwordInput.classList.add(`error`)

                    setTimeout(() => {
                        passwordInput.classList.remove(`error`)
                    }, 2500);
                }
            } else if (email_numberValue === '' || passwordValue === '') {
                console.log(`Заполните все`);

                passwordInput.classList.add(`error`)
                email_numberInput.classList.add(`error`)

                setTimeout(() => {
                    passwordInput.classList.remove(`error`)
                    email_numberInput.classList.remove(`error`)
                }, 2500);
            } else {
                console.log(`Пользователь не найден`);

                email_numberInput.classList.add(`error`)

                setTimeout(() => {
                    email_numberInput.classList.remove(`error`)
                }, 2500);
            }
        })
    }

    catch (err) {
        console.log(err);
    }
}

let passwordInput = document.querySelector(`.passwordInput`)
let hidePassword = document.querySelector(`.password-hide-btn`)

hidePassword.addEventListener(`click`, () => {

    if (passwordInput.getAttribute(`type`) === 'text') {
        passwordInput.setAttribute(`type`, `password`)
        hidePassword.src = `../icons/eye-svgrepo-com.svg`
    } else if (passwordInput.getAttribute(`type`) === `password`) {
        passwordInput.setAttribute(`type`, `text`)
        hidePassword.src = `../icons/eye-slash-svgrepo-com.svg`
    }
})

loginFunction()