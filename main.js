const input = document.getElementById('timeInput');
const button = document.getElementById('startBtn');
const display = document.getElementById('display');

let intervalId;

button.onclick = function() {
    let seconds = parseInt(input.value);

    if (isNaN(seconds) || seconds <= 0) {
        input.value = "";
        return;
    }

    clearInterval(intervalId);
    display.innerText = seconds;

    intervalId = setInterval(() => {
        seconds--;
        display.innerText = seconds;

        if (seconds <= 0) {
            clearInterval(intervalId);
            setTimeout(() => {
                alert("Время вышло!");
            }, 10);
        }
    }, 1000);
};