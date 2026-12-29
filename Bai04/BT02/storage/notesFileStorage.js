import { Platform } from 'react-native';

let FileSystem = null;
try {
  // Trên Expo Snack Web thường không resolve được native module expo-file-system
  if (Platform.OS !== 'web') {
    // eslint-disable-next-line global-require
    FileSystem = require('expo-file-system');
  }
} catch (error) {
  console.warn('expo-file-system unavailable, using fallback storage:', error);
  FileSystem = null;
}

export const CATEGORIES = ['Học tập', 'Công việc', 'Cá nhân', 'Ý tưởng'];

const hasNativeFS = Boolean(FileSystem && FileSystem.documentDirectory);
const BASE_DIR = hasNativeFS ? FileSystem.documentDirectory : '';

export const NOTES_FILE_URI = hasNativeFS ? `${BASE_DIR}notes.json` : 'memory://notes.json';
export const BACKUP_DIR_URI = hasNativeFS ? `${BASE_DIR}backups/` : 'memory://backups/';

let memoryNotes = [];
const memoryBackups = [];

function normalizeNotes(data) {
  if (!Array.isArray(data)) return [];
  return data
    .filter((item) => item && typeof item === 'object')
    .map((item, idx) => ({
      id: String(item.id || `NOTE-${Date.now()}-${idx}`),
      title: String(item.title || 'Không tiêu đề'),
      content: String(item.content || ''),
      category: CATEGORIES.includes(item.category) ? item.category : 'Cá nhân',
      updatedAt: String(item.updatedAt || new Date().toISOString()),
    }));
}

export async function ensureBackupDir() {
  if (!hasNativeFS || !BACKUP_DIR_URI) return;
  const info = await FileSystem.getInfoAsync(BACKUP_DIR_URI);
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(BACKUP_DIR_URI, { intermediates: true });
  }
}

export async function loadNotesFromFile() {
  if (!hasNativeFS) {
    return {
      notes: normalizeNotes(memoryNotes),
      recovered: false,
      reason: 'Đang chạy Web fallback (bộ nhớ tạm). Kiểm thử file notes.json thực tế trên Expo Go.',
    };
  }

  try {
    const info = await FileSystem.getInfoAsync(NOTES_FILE_URI);
    if (!info.exists) {
      await saveNotesToFile([]);
      return { notes: [], recovered: false, reason: null };
    }
    const raw = await FileSystem.readAsStringAsync(NOTES_FILE_URI, {
      encoding: FileSystem.EncodingType.UTF8,
    });
    const parsed = JSON.parse(raw);
    const notes = normalizeNotes(parsed);
    return { notes, recovered: false, reason: null };
  } catch (error) {
    console.warn('notes.json invalid or unreadable:', error);
    await saveNotesToFile([]);
    return {
      notes: [],
      recovered: true,
      reason: 'Tệp notes.json không hợp lệ hoặc bị hỏng, đã khởi tạo lại danh sách rỗng.',
    };
  }
}

export async function saveNotesToFile(notes) {
  const normalized = normalizeNotes(notes);
  memoryNotes = normalized;

  if (!hasNativeFS) {
    return normalized;
  }

  await FileSystem.writeAsStringAsync(NOTES_FILE_URI, JSON.stringify(normalized, null, 2), {
    encoding: FileSystem.EncodingType.UTF8,
  });
  return normalized;
}

export async function createBackupFile(notes) {
  const normalized = normalizeNotes(notes);
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const fileName = `notes-backup-${stamp}.json`;
  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    notes: normalized,
  };

  if (!hasNativeFS) {
    const uri = `${BACKUP_DIR_URI}${fileName}`;
    memoryBackups.unshift({
      name: fileName,
      uri,
      content: JSON.stringify(payload, null, 2),
    });
    return uri;
  }

  await ensureBackupDir();
  const backupUri = `${BACKUP_DIR_URI}${fileName}`;
  await FileSystem.writeAsStringAsync(backupUri, JSON.stringify(payload, null, 2), {
    encoding: FileSystem.EncodingType.UTF8,
  });
  return backupUri;
}

export async function listBackups() {
  if (!hasNativeFS) {
    return memoryBackups.map(({ name, uri }) => ({ name, uri }));
  }

  await ensureBackupDir();
  const files = await FileSystem.readDirectoryAsync(BACKUP_DIR_URI);
  return files
    .filter((name) => name.endsWith('.json'))
    .sort()
    .reverse()
    .map((name) => ({
      name,
      uri: `${BACKUP_DIR_URI}${name}`,
    }));
}

export async function restoreFromBackup(backupUri) {
  let raw = '';

  if (!hasNativeFS) {
    const found = memoryBackups.find((b) => b.uri === backupUri);
    if (!found) {
      throw new Error('Không tìm thấy bản sao lưu.');
    }
    raw = found.content;
  } else {
    raw = await FileSystem.readAsStringAsync(backupUri, {
      encoding: FileSystem.EncodingType.UTF8,
    });
  }

  const parsed = JSON.parse(raw);
  const rawNotes = Array.isArray(parsed) ? parsed : parsed?.notes;
  if (!Array.isArray(rawNotes)) {
    throw new Error('Định dạng bản sao lưu không hợp lệ.');
  }
  return saveNotesToFile(rawNotes);
}

export function buildSampleNotes(count = 10) {
  const now = Date.now();
  return Array.from({ length: count }, (_, i) => {
    const num = i + 1;
    const category = CATEGORIES[i % CATEGORIES.length];
    return {
      id: `NT-${String(num).padStart(3, '0')}`,
      title: `Ghi chú mẫu #${num}`,
      content: `Nội dung chi tiết cho ghi chú số ${num} thuộc danh mục ${category}.`,
      category,
      updatedAt: new Date(now - i * 3600 * 1000).toISOString(),
    };
  });
}
