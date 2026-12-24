import test from 'node:test';
import assert from 'node:assert/strict';
import { HabitModel } from '../src/model/model.js';
import { HabitPresenter } from '../src/presenter/presenter.js';

for (const status of ['completed', 'active']) {
    test('retain filter during changes: ' + status, () => {
        let visible;
        const view = {
            bindAdd() {}, bindDelete() {}, bindEdit() {}, bindFilter() {}, bindToggleStatus() {},
            renderHabits(items) { visible = items.map(item => item.name); }
        };
        const presenter = new HabitPresenter(new HabitModel([{ id: '1', name: 'Walk', status }]), view);
        presenter.handleFilter(status);
        presenter.handleAdd({ id: '2', name: 'Read', status: status === 'active' ? 'completed' : 'active' });
        assert.deepEqual(visible, ['Walk']);
        presenter.handleEdit({id: '1', name: 'Run', description: ''});
        assert.deepEqual(visible, ['Run']);
        presenter.handleToggleStatus('2');
        assert.deepEqual(visible, ['Run', 'Read']);
        presenter.handleToggleStatus('2');
        presenter.handleDelete('1');
        assert.deepEqual(visible, []);
        presenter.handleFilter('all');
        assert.deepEqual(visible, ['Read']);
    });
}
