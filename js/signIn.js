//דף הרשמה
const form = document.querySelector("form")
const body = document.querySelector("body")
const name = document.querySelector("#userName")
const id = document.querySelector("#userId")
const pswd = document.querySelector("#userCode")
const check = document.querySelector("#checkCode")
const email = document.querySelector("#email")
const phone = document.querySelector("#phone")
const msg = document.querySelector("#msg")

let users = []
let user = {}

// בדיקות תקינות של הטופס
// 1
id.addEventListener("change", () => {
    if(id.value.length != 9)
        {
            id.value = "ת.ז. לא תקינה"
            setTimeout(()=> id.value = "", 3000)
        }
})
// 2
check.addEventListener("change", () => {
    if(pswd.value != check.value)
        {
            alert("the password is not the same")
            check.value = ""
        }
})

// הכנסת המשתמש למערך המשתמשים ומעבר לכניסה
form.addEventListener("submit", (event) => { 
    event.preventDefault()
if(id.value != "" && name.value != "" && check.value != "")
    // בדיקה האם שדות החובה מולאו
    {
        //יצירת משוב למשתמש על הרישום
        
        form.remove()
        const vi = document.createElement("h1")
        vi.classList.add("vi")
        vi.textContent = "✔"
        const success = document.createElement("h3")
        success.classList.add("success")
        success.textContent = " נרשמת בהצלחה! "
        body.append(vi, success)
        setTimeout(
            () => window.location.href = "./enterance.html", 1500)
        //עיבוד נתוני המשתמש
        user = {
            name: name.value,
            id: id.value,
            pswd: pswd.value,
            phone: phone.value,
            email: email.value,
            msg: msg.value,
            score: 0
        }
        users = JSON.parse(users = localStorage.getItem("users"))
        console.log(users);
        users.push(user)
        localStorage.setItem("users",JSON.stringify(users))
}
})
