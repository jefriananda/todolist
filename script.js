const tasks = JSON.parse(localStorage.getItem("tasks")) || [] // get task from localstorage
const addBtn = document.getElementById("add")

function renderTasks() {
    const list = document.getElementById("list")
    list.innerHTML = ""

    tasks.forEach((task, index) => {
        const li = document.createElement("li")
        li.innerHTML = `${index + 1}.<p>${task}</p>`

        const deleteBtn = document.createElement("button")
        deleteBtn.setAttribute("id", "delete")

        deleteBtn.innerHTML = "×<span>delete</span>"
        deleteBtn.addEventListener("click", () => {
            deleteTask(index)
        })

        li.appendChild(deleteBtn)
        list.appendChild(li)
    })
}

addBtn.addEventListener("click", () => {
    addTask()
})

function addTask() {
    const input = document.getElementById("task")
    const text = input.value.trim()

    if (text === "") return

    tasks.push(text)
    saveToLocalStorage()
    renderTasks()

    input.value = ""
}

function deleteTask(index) {
    tasks.splice(index, 1)
    saveToLocalStorage()
    renderTasks()
}

function saveToLocalStorage() {
    localStorage.setItem("tasks", JSON.stringify(tasks))
}

renderTasks()