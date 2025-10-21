import { Manager, Socket } from 'socket.io-client'

let socket: Socket;

export const connetToServer = ( token: string ) => {

    const manager = new Manager('http://localhost:3000/socket.io/socket.io.js', {
        extraHeaders: {
            hola: 'mundo',
            authentication: token
        }
    })

    socket?.removeAllListeners();
    socket = manager.socket('/');

    addListeners();
};

const addListeners = () => {

    const serverStatusLabel = document.querySelector('#server-status');
    const clientsUl = document.querySelector('#clients-ul');
    const messsageForm = document.querySelector<HTMLFormElement>('#messsage-form');
    const messageInput = document.querySelector<HTMLInputElement>('#message-input');
    const messagesUl = document.querySelector('#order-ul');

    socket.on('connect', () => {
        if (serverStatusLabel) {
            serverStatusLabel.innerHTML = 'Connected';
        }
    });

    socket.on('disconnect', () => {
        if (serverStatusLabel) {
            serverStatusLabel.innerHTML = 'Disconnect';
        }
    });

    socket.on('clients-updated', ( clients: string[] ) => {
        console.log({clients})
        let clientsHtml = '';
        clients.forEach( client_id => {
            clientsHtml += `
                <li>${client_id}</li>
            `
        })

        if ( clientsUl ) clientsUl.innerHTML = clientsHtml;
    })

    messsageForm?.addEventListener('submit', (event) => {
        event.preventDefault();

        if ( messageInput && (messageInput.value.trim().length <= 0 ) ) return;
        
        socket.emit('message-from-client', { 
            id: 'YO',
            message: messageInput?.value
        });

        if ( messageInput ) messageInput.value = '';
    });

    socket.on('message-from-server', ( payload: { fullName: string, message: string } ) => {

        const newMessage = `
            <li>
                <strong>${payload.fullName}</strong>
                <strong>${payload.message}</strong>
            </li>
        `;

        const li = document.createElement('li');
        li.innerHTML = newMessage;

        console.log(messagesUl)

        if (messagesUl) {
            messagesUl.append( li );
            console.log('aqui')
        } 
        
        console.log('aqui2')

    });
};