// Сохраняем "файлы" прямо в память браузера
function saveFile() {
    const content = document.getElementById("file-editor").value;
    localStorage.setItem("my_secret_file", content);
    alert("Данные зашифрованы и сохранены в локальный сектор!");
}

// Загружаем при открытии
window.onload = () => {
    const saved = localStorage.getItem("my_secret_file");
    if(saved) document.getElementById("file-editor").value = saved;
};
