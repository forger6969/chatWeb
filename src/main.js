function telegramAnim() {

    let animBox = document.querySelector(`.logo-anim-box`)
    animBox.innerHTML = `
    <div class="logo-circle"></div>
    <img class="logo-plane" src="./icons/Telegram_2019_Logo.svg-Photoroom.png" alt="">
    `
    let circle = animBox.querySelector(`.logo-circle`)

    setTimeout(() => {
        circle.classList.add(`anim`)
        setTimeout(() => {
            animBox.remove()
        }, 300);

    }, 1000);

}

telegramAnim()

const API = 'https://serverchat-df6p.onrender.com/messages'

async function serverGET() {
    try {
        const response = await fetch(API)
        const message = await response.json()
        console.log(message);

        let msgBox = document.querySelector(`.messages-box`)
        msgBox.innerHTML = ''

        message.forEach(msg => {
            let p = document.createElement(`p`)
            p.classList = `message`
            p.innerHTML = `<span class="username">${msg.user}</span>${msg.text}`

            msgBox.append(p)
        });
    }

    catch (err) {
        console.log(err);
    }
}

serverGET()

function postMessages(user, text) {

    fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user: user, text: text })
    })
        .then(res => res.json())
        .then(console.log);
}

let userInput = document.getElementById(`userInput`)
let messageInput = document.getElementById(`messageInput`)
let sendBtn = document.querySelector(`.sendBtn`)

sendBtn.addEventListener(`click`, async () => {


    let userValue = userInput.value;
    let messageValue = messageInput.value;

    if (userValue !== '' && messageValue !== '') {

        userInput.value = ''
        messageInput.value = ''

        postMessages(userValue, messageValue);
        serverGET();
    } else {
        userInput.style.border = `1px solid red`
        messageInput.style.border = `1px solid red`

        setTimeout(() => {
            userInput.style.border = `1px solid #adadad`
            messageInput.style.border = `1px solid #adadad`
        }, 2000);
    }
})

window.addEventListener(`keydown`, (k) => {
    if (k.key === `Enter`) {

        let userValue = userInput.value;
        let messageValue = messageInput.value;

        if (userValue !== '' && messageValue !== '') {

            userInput.value = ''
            messageInput.value = ''

            postMessages(userValue, messageValue);
            serverGET();
        } else {
            userInput.style.border = `1px solid red`
            messageInput.style.border = `1px solid red`

            setTimeout(() => {
                userInput.style.border = `1px solid #adadad`
                messageInput.style.border = `1px solid #adadad`
            }, 2000);
        }
    }
});