const createButton = document.getElementById("createRoom");
const joinButton = document.getElementById("joinRoom");

const roomInput = document.getElementById("roomCode");
const message = document.getElementById("message");

const home = document.getElementById("home");
const call = document.getElementById("call");

const roomInfo = document.getElementById("roomInfo");
const callStatus = document.getElementById("callStatus");

const status = document.getElementById("status");

function generateRoomCode() {
    return Math.random().toString(36).substring(2, 10).toUpperCase();
}

function showCall(code) {
    home.style.display = "none";
    call.style.display = "block";

    roomInfo.textContent = "ROOM: " + code;
    callStatus.textContent = "CONNECTING...";
    status.textContent = "ROOM CREATED";
}

createButton.addEventListener("click", () => {
    const code = generateRoomCode();

    roomInput.value = code;
    showCall(code);

    message.textContent = "Room created.";
});

joinButton.addEventListener("click", () => {
    const code = roomInput.value.trim().toUpperCase();

    if (!code) {
        message.textContent = "ENTER A ROOM CODE FIRST.";
        return;
    }

    showCall(code);
});

document.getElementById("hangupButton").addEventListener("click", () => {
    call.style.display = "none";
    home.style.display = "block";

    status.textContent = "OFFLINE";
    message.textContent = "Call ended.";
});

document.getElementById("micButton").addEventListener("click", (event) => {
    const button = event.currentTarget;

    if (button.textContent === "MIC ON") {
        button.textContent = "MIC OFF";
    } else {
        button.textContent = "MIC ON";
    }
});const createButton = document.getElementById("createRoom");
const joinButton = document.getElementById("joinRoom");

const roomInput = document.getElementById("roomCode");
const message = document.getElementById("message");

const home = document.getElementById("home");
const call = document.getElementById("call");

const roomInfo = document.getElementById("roomInfo");
const callStatus = document.getElementById("callStatus");

const status = document.getElementById("status");

function generateRoomCode() {
    return Math.random().toString(36).substring(2, 10).toUpperCase();
}

function showCall(code) {
    home.style.display = "none";
    call.style.display = "block";

    roomInfo.textContent = "ROOM: " + code;
    callStatus.textContent = "CONNECTING...";
    status.textContent = "ROOM CREATED";
}

createButton.addEventListener("click", () => {
    const code = generateRoomCode();

    roomInput.value = code;
    showCall(code);

    message.textContent = "Room created.";
});

joinButton.addEventListener("click", () => {
    const code = roomInput.value.trim().toUpperCase();

    if (!code) {
        message.textContent = "ENTER A ROOM CODE FIRST.";
        return;
    }

    showCall(code);
});

document.getElementById("hangupButton").addEventListener("click", () => {
    call.style.display = "none";
    home.style.display = "block";

    status.textContent = "OFFLINE";
    message.textContent = "Call ended.";
});

document.getElementById("micButton").addEventListener("click", (event) => {
    const button = event.currentTarget;

    if (button.textContent === "MIC ON") {
        button.textContent = "MIC OFF";
    } else {
        button.textContent = "MIC ON";
    }
});
