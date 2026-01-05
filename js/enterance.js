// דף הכניסה לאתר
const id = document.querySelector("#userId")
const code = document.querySelector("#userCode")
const form = document.querySelector("form")
let users = JSON.parse(localStorage.getItem("users"))

if (users === null) {//אם עוד לא הוגדר מערך המשתמשים
    localStorage.setItem("users",JSON.stringify([]))
    users = JSON.parse(localStorage.getItem("users"))
}
// שליחת הטופס לבדיקה
form.addEventListener("submit",(event)=>{
        event.preventDefault()
        const user = users.find((item) => {
            return item.id == id.value && item.pswd == code.value
    })

    if (user === undefined){
                alert(" משתמש לא קיים הירשם למערכת או נסה שוב ")
        code.value = ""
    }

    else{ 
        localStorage.setItem("currentUser", JSON.stringify(user))
        location.href = "./home.html"
    }
})


