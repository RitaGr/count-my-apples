const STORAGE_KEY = 'appleCravingState';

export const state = {
    initialized: false,
    startDate: null,

    apples: 0,
    cravings: 0,

    appleBodies: [],
    cravingBodies: []
};

export function loadState() {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
        initializeState();
        return;
    }

    Object.assign(state, JSON.parse(saved));
}

export function initializeState() {
    state.initialized = true;
    state.startDate = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

    state.apples = 0;
    state.cravings = 0;
    state.appleBodies = [];
    state.cravingBodies = [];

    saveState();
}

export function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetState() {
    localStorage.removeItem(STORAGE_KEY);

    state.apples = 0;
    state.cravings = 0;
    state.appleBodies = [];
    state.cravingBodies = [];
}


