//דף הבית
const helloUser = document.querySelector("#helloUser")
const remember = document.querySelector("#remember")
const game = document.querySelectorAll(".g")
const clickAuio = document.querySelector("#clickAudio")

const currentUser = JSON.parse(localStorage.getItem("currentUser"))//ייבוא המשתמש הנוכחי
helloUser.textContent = `שלום ${currentUser.name},   צברת  ${currentUser.score} נקודות`

remember.addEventListener("click", () => {//מעבר למשחק
    clickAuio.play()
    setTimeout(() => window.location.href = "./game.html", 500)
})

game.forEach(element=>element.addEventListener("click", () => {//משחקים שעדיין בפיתוח
    clickAuio.play()
    setTimeout(() => window.location.href = "./error.html", 500)
    
})) 