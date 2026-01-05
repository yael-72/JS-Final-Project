//דף המשחק
const min =  document.querySelector("#min")
const sec = document.querySelector("#sec")
const points = document.querySelector("#points")
const emugContainer = document.querySelector("#cardsContainer")
const coversContainer = document.querySelector("#coversContainer") 
const gameTitle = document.querySelector("#title")
const try1 = document.querySelector("#try")
const zugot = document.querySelector("#zugot")
const grade = document.querySelector("#grade")
const clickAuio = document.querySelector("#clickAudio")
const timerEnd = document.querySelector("#timerEnd")
const pair = document.querySelector("#pair")
const claps = document.querySelector("#claps")
const error = document.querySelector("#error")
const body = document.querySelector("body")

gameTitle.textContent = " חפשו זוג "

const emugArr = ['😲', '😂', '😃', '😊', '🥰',// מערך אימוגים ליצירת קלפים בהמשך
                 '🤪', '😉', '😘', '😋', '😏',
                 '😴', '😍', '🤗', '🤩']
const cardsArr = []
const ezer = []
const coverArr = []
const pairArr = []
let clickPair = 0

const currentUser = JSON.parse(localStorage.getItem("currentUser"))//ייבוא המשתמש הנוכחי

//timer
let seconds = 30
let minutes = 2
const stop = setInterval(()=>{
    if (seconds < 12 && minutes == 0)//סוף טיימר- שמע
        setInterval(() => timerEnd.play(), 1000)
    if(seconds === 1)//אתחול השניות
    {
         if(minutes === 0){//סיום הטיימר
            sec.textContent = "0"
            location.href = "../html/gameOver.html"
            //  currentUser.score += Number(grade.textContent)
            // localStorage.setItem("currentUser",JSON.stringify(currentUser))
            clearInterval(stop)
            return
        }
        seconds = 60
        sec.textContent = "00"
        points.textContent = ":"
        setTimeout(() => {
            minutes--
            min.textContent = minutes}, 1000)
    }
    else {
        seconds--
        sec.textContent = seconds
    }
    if(seconds < 10)
        points.textContent = ":0"
    
}, 1000)

//איפוס מערך העזר
for (let i = 0; i < emugArr.length; i++) {
    ezer[i] = 0
}

let rand
// סידור מערך האימוגים באופן רנדומלי
while (cardsArr.length < emugArr.length * 2)
    {
        rand = Math.floor(Math.random() * emugArr.length)
        if (ezer[rand] < 2)
            {
                cardsArr.push(emugArr[rand])
                ezer[rand]++
            }
    }
 
    // יצירת הכרטיסים עפ"י סדר המערך הנ"ל
    // body.append(gameTitle)
    for (let i = 0; i < cardsArr.length; i++){
        const emug = document.createElement("div")
        emug.classList.add("a" + (i + 1))
        emug.textContent = cardsArr[i]
        emugContainer.append(emug )
}

// יצירת קלפי הכיסוי
for (let i = 0; i < cardsArr.length; i++) {
    const cov = document.createElement("img")
    cov.src = "../images/93d65a6e-c1e2-4efa-90cc-11e8aae21bf6.jpg"
    cov.classList.add("b" + (i + 1), "cov")
    coversContainer.append(cov)
    
    //ארוע- לחיצה על הקלף ההפוך
    cov.addEventListener("click", () => {
        if(clickPair == 2)
            return
        clickAuio.play()
        clickPair++
         // הסתרת הקלף
        cov.style.opacity = "0"

       // עדכון המערך ששומר את מס' הקלפים שנלחצו
        if (clickPair === 1)//לחיצה ראשונה
            pairArr[0] = cov
        else { 
            if(pairArr[0].className == cov.className){//לחיצה כפולה על קלף
                clickPair--
                return
            }
                
            pairArr[1] = cov//לחיצה שניה
        if (!checkIsPair())//לא זוג
            {
                try1.textContent = Number(try1.textContent) + 1
                error.play()
                setTimeout(() => {
                    pairArr[0].style.opacity = "1"
                    pairArr[1].style.opacity = "1"
                    clickPair = 0
                }, 500)
                
            }

            else{//זוג
                pair.play()
                zugot.textContent = Number(zugot.textContent) + 1
                grade.textContent = Number(zugot.textContent) * 5
                gameTitle.textContent =" !!!נמצא זוג"
                currentUser.score += 5
                // console.log(currentUser);
                localStorage.setItem("currentUser",JSON.stringify(currentUser))
                 
                setTimeout(() => {
                    arr = pairArr[0].className.split(" ")
                    arr1 = pairArr[1].className.split(" ")
                    const e1 = document.querySelector(".a" + arr[0].slice(1))
                    const e2 = document.querySelector(".a" + arr1[0].slice(1))
                    e1.style.visibility = "hidden"
                    e2.style.visibility = "hidden"
                    pairArr[0].style.visibility = "hidden"
                    pairArr[1].style.visibility = "hidden"
                    //ניצחון
                    if(Number(grade.textContent) === 70){
                        claps.play()
                        setTimeout(() => { 
                            clearInterval(stop)
                            grade.textContent = 100
                            currentUser.score += 30
                            localStorage.setItem("currentUser", JSON.stringify(currentUser))
                            alert("ניצחת!!! נוספו לך 30 נקודות")
                            location.href = "./home.html"}, 500)
                    }
                    gameTitle.textContent = "חפש זוג"
                    clickPair = 0
                }, 1000
            )
        }
    }})
}
let arr, arr1
const checkIsPair = () => {
    arr = pairArr[0].className.split(" ")
    arr1 = pairArr[1].className.split(" ")
    return (cardsArr[arr[0].slice(1) - 1] === cardsArr[arr1[0].slice(1) - 1])
}



