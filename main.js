async function server() {
    try {
        const response = await fetch(`http://localhost:3000/messages`)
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

server()

function postMessages(user, text) {

    fetch("http://localhost:3000/messages", {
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

    let userValue = userInput.value
    let messageValue = messageInput.value
    userInput.value = ''
    messageInput.value = ''

    postMessages(userValue, messageValue);
    server();
})