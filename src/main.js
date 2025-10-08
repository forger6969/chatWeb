let currentUser = JSON.parse(localStorage.getItem(`currentUser`))
console.log(`CurrentUser`, currentUser);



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

    }, 1200);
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

        setTimeout(() => {
            msgBox.scrollTop = msgBox.scrollHeight;
        }, 0);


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

let messageInput = document.getElementById(`messageInput`)
let sendBtn = document.querySelector(`.sendBtn`)

sendBtn.addEventListener(`click`, async () => {


    let messageValue = messageInput.value;

    if (messageValue !== '') {

        messageInput.value = ''

        postMessages(currentUser.login, messageValue);
        setTimeout(() => {
            serverGET();

        }, 1200);
    } else {
        messageInput.style.border = `1px solid red`

        setTimeout(() => {
            messageInput.style.border = `1px solid #adadad`
        }, 2000);
    }
})

messageInput.addEventListener(`input`, () => {
    if (messageInput.value !== '') {
        sendBtn.classList.add(`active`)
    } else {
        sendBtn.classList.remove(`active`)
    }
})

window.addEventListener(`keydown`, async (k) => {
    if (k.key === `Enter`) {

        let messageValue = messageInput.value;

        if (messageValue !== '') {

            messageInput.value = ''

            postMessages(currentUser.login, messageValue);
            setTimeout(() => {
                serverGET();

            }, 1200);


        } else {
            messageInput.style.border = `1px solid red`

            setTimeout(() => {
                messageInput.style.border = `1px solid #adadad`
            }, 2000);
        }
    }
});