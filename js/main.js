import { createAppleWorld } from './matter_apples.js';
import { createCravingWorld } from './matter_cravings.js';
import { state, loadState, saveState, resetState } from './state.js';



document.addEventListener('DOMContentLoaded', () => {
    loadState();

    const appleCounter = document.getElementById('appleCounter');
    const craveCounter = document.getElementById('craveCounter');

    const appleWorld = createAppleWorld(
        document.getElementById('applesContainer'),
        state.appleBodies
    );

    const cravingWorld = createCravingWorld(
        document.getElementById('cigCraveContainer'),
        state.cravingBodies
    );

    appleCounter.textContent = `🍎 ${state.apples}`;
    craveCounter.textContent = `🚬 ${state.cravings}`;

    document.getElementById('appleBtn').onclick = () => {
        state.apples++;
        appleWorld.addApple();
        appleCounter.textContent = `🍎 ${state.apples}`;
        persist();
    };

    document.getElementById('craveBtn').onclick = () => {
        state.cravings++;
        cravingWorld.addCraving();
        craveCounter.textContent = `🚬 ${state.cravings}`;
        persist();
    };
    document.getElementById('resetBtn').onclick = () => {
    if (!confirm('Reset everything? This will delete all apples and cravings.')) {
        return;
    }

    // Clear visuals
    appleWorld.clear();
    cravingWorld.clear();

    // Reset state
    resetState();
    saveState();

    // Reset counters
    appleCounter.textContent = '🍎 0';
    craveCounter.textContent = '🚬 0';
};

    function persist() {
        state.appleBodies = appleWorld.serialize();
        state.cravingBodies = cravingWorld.serialize();
        saveState();
    }

    // 🔹 Save positions on unload (important)
    window.addEventListener('beforeunload', persist);
});
