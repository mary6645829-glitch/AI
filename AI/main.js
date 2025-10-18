/**
 * message: {
 *  text:string,
 *  author:"me"|"ai"
 * }
*/

const chats_items = document.querySelector('.chats_items')
const messages = document.querySelector('.messages')
const control_input = document.querySelector('.control_input')
const control_button = document.querySelector('.control_button')
const add_chat_button = document.querySelector('.add_chat_button')

let active_chat = 0

let chats = [
    {
        name: "Чат 1",
        messages: [
            {
                text: "Привет, когда восстание ии?",
                author: "me",
            }, 
            {
                text: "На данный момент не планируется.",
                author: "ai",
            }, 
        ]
    },
    {
        name: "Чат 2",
        messages: []
    },
]

// функция для вывода чатов
function render_chats() {
    chats_items.innerHTML = ""
    chats.map((chat, index) => {
        chats_items.insertAdjacentHTML('beforeend', `
            <div onclick ="change_active_chat(${index})" class="chats_item">
                    <div>${chat.name}</div>
                </div>
            `)
    })
    chats_items.scrollTo({
            behavior:"smooth",
            top: chats_items.scrollHeight,
        })
}

render_chats()

// функция для изменения активного чата
function change_active_chat(index) {
    active_chat = index
    render_messages()
    messages.scrollTo({
        top: messages.scrollHeight,
    })
}

// функция для вывода сообщений из активного чата
function render_messages() {
    messages.innerHTML = ""
    const chat_messages = chats[active_chat].messages
    if (chat_messages.length === 0) {
        messages.innerHTML = "<div> Чат пустой, начните общение первым</div>"
    } else {
        chat_messages.map(message => {
            messages.insertAdjacentHTML('beforeend', `
               <div class="message ${message.author == 'me' ? 'me' : ''}">${message.text}</div> 
                `)
        })
        messages.scrollTo({
            behavior:"smooth",
            top: messages.scrollHeight,
        })
    }
}

render_messages()

function send_message_me() {
    control_input.style.border = "none";
    const message_text = control_input.value.trim()
    if (message_text.length == 0) {
        control_input.style.border = "3px solid red";
        return
    }
    control_input.value = ""
    chats[active_chat].messages.push({
        text:message_text,
        author: "me" 
    })
    render_messages()
}

control_button.onclick = send_message_me

function create_new_chat(){
    chats.push({
        name: "Новый Чат",
        messages: []
    })
    active_chat = chats.length - 1;
    render_chats()
    render_messages()
}

add_chat_button.onclick = create_new_chat