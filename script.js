
// Telegram Web App
const tg = window.Telegram?.WebApp;

// Поточний інвентар
let currentInventory = [];
let pendingData = null;

// Ініціалізація Telegram
if (tg) {
    tg.ready();
    tg.expand();
    tg.MainButton.hide();

    tg.MainButton.onClick(() => {
        if (!pendingData) return;

        tg.sendData(JSON.stringify(pendingData));
        pendingData = null;
    });
}

// ...existing code...

// Генерація нового завдання
questButton.addEventListener("click", () => {
    const index = Math.floor(Math.random() * QUEST_TASKS.length);
    const task = QUEST_TASKS[index];

    questText.textContent = task;
    updateStats(questTime);

    if (tg) {
        pendingData = { type: "quest", task };
        tg.MainButton.setText("Надіслати завдання в чат 🗺️");
        tg.MainButton.show();
    }
});

// Перевірка наплічника
inventoryButton.addEventListener("click", () => {
    const pool = INVENTORY_POOL.slice();
    const selected = [];

    while (selected.length < 3) {
        const index = Math.floor(Math.random() * pool.length);
        selected.push(pool.splice(index, 1)[0]);
    }

    currentInventory = selected;
    inventoryList.replaceChildren();

    currentInventory.forEach((item) => {
        const listItem = document.createElement("li");
        listItem.textContent = item;
        inventoryList.appendChild(listItem);
    });

    if (tg) {
        pendingData = { type: "inventory", items: currentInventory };
        tg.MainButton.setText("Надіслати спорядження в чат 🎒");
        tg.MainButton.show();
    }

    updateStats(inventoryTime);
});

// Визначення настрою провідника
moodButton.addEventListener("click", () => {
    const index = Math.floor(Math.random() * MOOD_PHRASES.length);

    moodText.textContent = MOOD_PHRASES[index];

    updateStats(moodTime);
});
