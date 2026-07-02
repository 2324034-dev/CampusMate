
// ===========================
// 今日の日付を表示
// ===========================
const date = document.getElementById("date");

if (date) {
    const today = new Date();
    date.textContent = "今日の日付：" + today.toLocaleDateString("ja-JP");
}

// ===========================
// ページ読み込み時
// ===========================
window.onload = function () {

    // tasks.html以外では何もしない
    const list = document.getElementById("taskList");

    if (!list) return;

    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        createTask(task.name, task.deadline);
    });

}

// ===========================
// ログイン機能
// ===========================
function login(){

    const user = document.getElementById("username");
    const pass = document.getElementById("password");

    if(!user || !pass) return;

    if(user.value === "admin" && pass.value === "1234"){

        window.location.href = "index.html";

    }else{

        alert("ユーザー名またはパスワードが違います");

    }

}

// ===========================
// 課題追加
// ===========================
function addTask(){

    const input = document.getElementById("taskInput");
    const deadline = document.getElementById("deadline");

    if(input.value.trim() === ""){

        alert("課題名を入力してください！");
        return;

    }

    createTask(input.value, deadline.value);

    saveTasks();

    input.value = "";
    deadline.value = "";

}

// ===========================
// 課題表示
// ===========================
function createTask(taskName, deadline){

    const list = document.getElementById("taskList");

    const li = document.createElement("li");

    // チェックボックス
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // 課題名
    const span = document.createElement("span");

    if(deadline){
        span.textContent = taskName + "（締切：" + deadline + "）";
    }else{
        span.textContent = taskName;
    }

    // チェックされた時
    checkbox.onchange = function(){

        if(checkbox.checked){

            span.style.textDecoration = "line-through";
            span.style.color = "gray";

        }else{

            span.style.textDecoration = "none";
            span.style.color = "black";

        }

    }

    // 削除ボタン
    const button = document.createElement("button");

    button.textContent = "削除";

    button.onclick = function(){

        li.remove();

        saveTasks();

    }

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(button);

    list.appendChild(li);

}

// ===========================
// LocalStorageへ保存
// ===========================
function saveTasks(){

    const items = document.querySelectorAll("#taskList li");

    const tasks = [];

    items.forEach(li=>{

        const span = li.querySelector("span");

        const text = span.textContent;

        let name = text;
        let deadline = "";

        if(text.includes("（締切：")){

            name = text.split("（締切：")[0];
            deadline = text.split("（締切：")[1].replace("）","");

        }

        tasks.push({
            name:name,
            deadline:deadline
        });

    });

    localStorage.setItem("tasks",JSON.stringify(tasks));

}