// Основная логика Cyber-Commander
const storageKey = "cyber_data";

function saveVault() {
    const fileName = document.getElementById("file-name").value;
    const content = document.getElementById("file-content").value;
    
    // Сохраняем в объект, чтобы можно было хранить много файлов
    let data = JSON.parse(localStorage.getItem(storageKey) || "{}");
    data[fileName] = content;
    
    localStorage.setItem(storageKey, JSON.stringify(data));
    alert("Сектор " + fileName + " успешно зашифрован!");
    updateFileList();
}

function updateFileList() {
    const list = document.getElementById("file-list");
    list.innerHTML = "";
    let data = JSON.parse(localStorage.getItem(storageKey) || "{}");
    
    Object.keys(data).forEach(name => {
        let div = document.createElement("div");
        div.className = "file-item";
        div.innerText = "> " + name;
        div.onclick = () => {
            document.getElementById("file-name").value = name;
            document.getElementById("file-content").value = data[name];
        };
        list.appendChild(div);
    });
}

// При запуске обновляем список
updateFileList();
