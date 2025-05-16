import { HabitModel } from './model/model.js';
import { HabitView } from './view/view.js';
import { HabitPresenter } from './presenter/presenter.js';
import { initialHabits } from './mock/ActiveHabits.js';

document.addEventListener("DOMContentLoaded", () => {
    const model = new HabitModel(initialHabits);
    const view = new HabitView();
    new HabitPresenter(model, view);
});
    