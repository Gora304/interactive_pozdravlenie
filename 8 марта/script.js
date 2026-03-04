let compliments = [
    "Ты самая добрая!",
    "Ты невероятная!",
    "Ты вдохновляешь!",
    "Ты делаешь каждый день лучше!",
    "Ты прекрасна как весна!",
    "Твоя улыбка освещает всё вокруг!",
    "Ты настоящее чудо!",
    "С тобой мир становится ярче!"
];

function generate() {
    let name = document.getElementById("name").value;
    let role = document.getElementById("role").value;
    
    // Проверка на пустое имя
    if (!name.trim()) {
        alert("Пожалуйста, введите имя!");
        return;
    }
    
    let randomText = compliments[Math.floor(Math.random() * compliments.length)];
    let message = `С 8 Марта, ${role} ${name}! 💐 ${randomText}`;
    
    document.getElementById("output").innerText = message;
    createConfetti();
}

function createConfetti() {
    // Удаляем старые конфетти
    let oldConfetti = document.querySelectorAll('.confetti');
    oldConfetti.forEach(c => c.remove());
    
    // Создаём новые
    const colors = ['#ff4d4d', '#ff8a8a', '#ffb3b3', '#ffd9d9', '#ff69b4', '#ff1493'];
    
    for (let i = 0; i < 50; i++) {
        let conf = document.createElement("div");
        conf.className = "confetti";
        
        // Случайное положение
        conf.style.left = Math.random() * 100 + "%";
        
        // Случайный цвет
        conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Случайный размер
        let size = Math.random() * 10 + 5;
        conf.style.width = size + "px";
        conf.style.height = size + "px";
        
        // Случайная задержка анимации
        conf.style.animationDelay = Math.random() * 2 + "s";
        
        // Случайная длительность анимации
        conf.style.animationDuration = (Math.random() * 2 + 2) + "s";
        
        document.body.appendChild(conf);
        
        // Удаляем конфетти после анимации
        setTimeout(() => {
            conf.remove();
        }, 5000);
    }
}

// Добавляем возможность нажать Enter в поле ввода
document.getElementById('name').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        generate();
    }
});