import AsyncStorage from '@react-native-async-storage/async-storage';

const NOTES_KEY = '@offline_note_app_items_v1';
const DRAFT_KEY = '@offline_note_app_draft_v1';

const memoryStore = {
  notes: [],
  draft: null,
};

export async function loadNotes() {
  try {
    const raw = await AsyncStorage.getItem(NOTES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.warn('loadNotes fallback:', err);
    return memoryStore.notes;
  }
}

export async function saveNotes(notes) {
  memoryStore.notes = notes;
  try {
    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  } catch (err) {
    console.warn('saveNotes fallback:', err);
  }
}

export async function loadDraft() {
  try {
    const raw = await AsyncStorage.getItem(DRAFT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    console.warn('loadDraft fallback:', err);
    return memoryStore.draft;
  }
}

export async function saveDraft(draft) {
  memoryStore.draft = draft;
  try {
    if (!draft || (!draft.title?.trim() && !draft.content?.trim())) {
      await AsyncStorage.removeItem(DRAFT_KEY);
    } else {
      await AsyncStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    }
  } catch (err) {
    console.warn('saveDraft fallback:', err);
  }
}

export async function clearDraft() {
  memoryStore.draft = null;
  try {
    await AsyncStorage.removeItem(DRAFT_KEY);
  } catch (err) {
    console.warn('clearDraft fallback:', err);
  }
}
