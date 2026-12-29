const addForm = document.querySelector(".add");
const tasks = document.querySelector(".tasks");
const clearAll = document.querySelector(".clear");
const messageSpan = document.querySelector(".message span");
const searchForm = document.querySelector(".search");


let pending = loadTasks();

function loadTasks() {
    try {
        const saved = JSON.parse(localStorage.getItem("tasks"));
        if (Array.isArray(saved)) return saved.filter(task => typeof task === "string");
    } catch {
        // Unreadable data: start again with the example task.
    }
    return ["Add a new task"];
}

function render() {
    // textContent shows a task containing HTML as text, so it never runs.
    tasks.replaceChildren(...pending.map((task, index) => {
        const item = document.createElement("li");
        item.dataset.index = index;
        const label = document.createElement("span");
        label.textContent = task;
        const remove = document.createElement("i");
        remove.className = "bi bi-trash-fill delete";
        item.append(label, remove);
        return item;
    }));
    const count = pending.length;
    messageSpan.textContent = `You have ${count} pending ${count === 1 ? "task" : "tasks"}.`;
    filterTask(searchForm.task.value.trim().toLowerCase());
}

function save() {
    localStorage.setItem("tasks", JSON.stringify(pending));
    render();
}


addForm.addEventListener("submit", event => {
    event.preventDefault();
    const value = addForm.task.value.trim();
    if (value) {
        pending.push(value);
        addForm.reset();
        save();
    }
});


tasks.addEventListener("click", event => {
    if (event.target.classList.contains("delete")) {
        pending.splice(Number(event.target.closest("li").dataset.index), 1);
        save();
    }
});


clearAll.addEventListener("click", () => {
    pending = [];
    save();
});

function filterTask(term){
    Array.from(tasks.children)
    .filter(task => {
        return !task.textContent.toLowerCase().includes(term);
    })
    .forEach(task => {
        task.classList.add("hide");
    });

    Array.from(tasks.children)
    .filter(task => {
        return task.textContent.toLowerCase().includes(term);
    })
    .forEach(task => {
        task.classList.remove("hide");
    });

}


// Enter would otherwise submit the form and reload the page.
searchForm.addEventListener("submit", event => event.preventDefault());

searchForm.addEventListener("input", event => {
    const term = searchForm.task.value.trim().toLowerCase();
    filterTask(term);
});


searchForm.addEventListener("click", event => {
    if(event.target.classList.contains("reset")){
        searchForm.reset();
        const term = searchForm.task.value.trim();
        filterTask(term);
    }
})

render();
