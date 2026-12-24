export class HabitView {
    constructor() {
        this.form = document.getElementById("habit-form");
        this.nameInput = document.getElementById("habit-name");
        this.descInput = document.getElementById("habit-description");
        this.statusInput = document.getElementById("habit-status");
        this.habitList = document.getElementById("habit-list");
        this.filterSelect = document.getElementById("status-filter");
    }

    clearForm() {
        this.nameInput.value = "";
        this.descInput.value = "";
        this.statusInput.value = "active";
    }

    renderHabits(habits) {
        this.habitList.innerHTML = "";

        habits.forEach(habit => {
            const habitItem = document.createElement("div");
            habitItem.className = "habit-item";

            habitItem.innerHTML = `
                <div class="title"></div>
                <div class="description"></div>
                <div class="status">Статус: ${habit.status === "completed" ? "Выполнена" : "Активна"}</div>
                <button data-id="${habit.id}" class="toggle-status-btn">Изменить статус</button>
                <button data-id="${habit.id}" class="edit-btn">Редактировать</button>
                <button data-id="${habit.id}" class="delete-btn">Удалить</button>
            `;

            habitItem.querySelector(".title").textContent = habit.name;
            habitItem.querySelector(".description").textContent = habit.description;
            this.habitList.appendChild(habitItem);
        });
    }

    bindToggleStatus(handler) {
        this.habitList.addEventListener("click", (e) => {
            if (e.target.classList.contains("toggle-status-btn")) {
                const id = e.target.dataset.id;
                handler(id);
            }
        });
    }


    bindAdd(handler) {
        this.form.addEventListener("submit", (e) => {
            e.preventDefault();
            const newHabit = {
                id: Date.now().toString(),
                name: this.nameInput.value,
                description: this.descInput.value,
                status: this.statusInput.value
            };
            handler(newHabit);
            this.clearForm();
        });
    }

    bindDelete(handler) {
        this.habitList.addEventListener("click", (e) => {
            if (e.target.classList.contains("delete-btn")) {
                const id = e.target.dataset.id;
                handler(id);
            }
        });
    }

    bindEdit(handler) {
    this.habitList.addEventListener("click", (e) => {
        if (e.target.classList.contains("edit-btn")) {
            const id = e.target.dataset.id;
            const name = prompt("Новое название:");
            const description = prompt("Новое описание:");

            if (name) {
                handler({ id, name, description });
            }
        }
    });
}


    bindFilter(handler) {
        this.filterSelect.addEventListener("change", (e) => {
            handler(e.target.value);
        });
    }
}
