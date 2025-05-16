export class HabitPresenter {
        constructor(model, view) {
        this.model = model;
        this.view = view;

        this.view.bindAdd(this.handleAdd);
        this.view.bindDelete(this.handleDelete);
        this.view.bindEdit(this.handleEdit);
        this.view.bindFilter(this.handleFilter);
        this.view.bindToggleStatus(this.handleToggleStatus);

        this.view.renderHabits(this.model.getHabits());
    }

    handleToggleStatus = (id) => {
        const habit = this.model.habits.find(h => h.id === id);
        if (habit) {
            const updatedHabit = {
                ...habit,
                status: habit.status === "active" ? "completed" : "active"
            };
            this.model.updateHabit(updatedHabit);
            const currentFilter = this.view.filterSelect.value;
            this.view.renderHabits(this.model.getHabits(currentFilter));
        }
    };


    handleAdd = (habit) => {
        this.model.addHabit(habit);
        this.view.renderHabits(this.model.getHabits());
    };

    handleDelete = (id) => {
        this.model.deleteHabit(id);
        this.view.renderHabits(this.model.getHabits());
    };

    handleEdit = (updatedData) => {
    const existingHabit = this.model.habits.find(h => h.id === updatedData.id);
    if (existingHabit) {
        const updatedHabit = {
            ...existingHabit,
            name: updatedData.name,
            description: updatedData.description
        };
        this.model.updateHabit(updatedHabit);
        const currentFilter = this.view.filterSelect.value;
        this.view.renderHabits(this.model.getHabits(currentFilter));
    }
};


    handleFilter = (status) => {
        const filtered = this.model.getHabits(status);
        this.view.renderHabits(filtered);
    };
}
