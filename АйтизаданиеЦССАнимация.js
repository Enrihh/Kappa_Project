function hi() {
    alert("Привет");
    console.log("Кнопка нажата");
}
function changeText() {
    document.getElementById("greeting").innerText = "Изменение1";
}
function changed() {
    document.getElementById("pText").innerText = "Изменение2";
}
let likes = 0;
let dislikes = 0;

function addLike() {
    likes = likes + 1;
    document.getElementById("LikeCount").innerText = likes;
    updateRating();
}
function addDislike() {
    dislikes = dislikes + 1;
    document.getElementById("DislikeCount").innerText = dislikes;
    updateRating();
}
function updateRating() {
    let result = likes - dislikes;
    let ratingDisplay = document.getElementById("RatingValue");
    ratingDisplay.innerText = result;
    if (result > 0) {
        ratingDisplay.style.color = "green";
    } else if (result < 0) {
        ratingDisplay.style.color = "red";
    } else {
        ratingDisplay.style.color = "black";
    }
}
function Auth() {
    let login = document.getElementById("login").value;
    let pass = document.getElementById("password").value;
    let message = document.getElementById("Message");
    if (login == "admin" && pass == "12345") {
        message.innerText = "Доступ разрешен! Добро пожаловать.";
        console.log("успешный вход");
    } else {
        message.innerText = "Ошибка! Неверный логин или пароль.";
        console.log("ошибка ввода");
    }
}
