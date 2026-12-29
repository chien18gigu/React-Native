import { Platform } from 'react-native';

let SQLite = null;
try {
  if (Platform.OS !== 'web') {
    // eslint-disable-next-line global-require
    SQLite = require('expo-sqlite');
  }
} catch (err) {
  console.warn('expo-sqlite unavailable, using fallback:', err);
  SQLite = null;
}

const DB_NAME = 'student_manager.db';

let dbInstance = null;
let fallbackState = {
  classes: [],
  students: [],
};

function hasNativeSQLite() {
  return Boolean(SQLite && typeof SQLite.openDatabaseSync === 'function');
}

function getDb() {
  if (!hasNativeSQLite()) return null;
  if (!dbInstance) {
    dbInstance = SQLite.openDatabaseSync(DB_NAME);
  }
  return dbInstance;
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validateStudentInput(input) {
  const code = String(input.code || '').trim().toUpperCase();
  const fullname = String(input.fullname || '').trim();
  const email = String(input.email || '').trim();
  const phone = String(input.phone || '').trim();
  const classId = Number(input.class_id);
  const score = Number(input.score);

  if (!classId) return 'Vui lòng chọn lớp học.';
  if (!code) return 'Mã sinh viên không được để trống.';
  if (!fullname) return 'Họ tên không được để trống.';
  if (!email || !validateEmail(email)) return 'Email không hợp lệ.';
  if (!phone) return 'Số điện thoại không được để trống.';
  if (Number.isNaN(score) || score < 0 || score > 10) {
    return 'Điểm phải nằm trong khoảng 0 đến 10.';
  }
  return null;
}

export async function initDatabase() {
  const db = getDb();
  if (!db) {
    return { mode: 'memory-fallback' };
  }

  db.execSync(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS classes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE
    );
    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      class_id INTEGER NOT NULL,
      code TEXT NOT NULL UNIQUE,
      fullname TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      score REAL NOT NULL CHECK (score >= 0 AND score <= 10),
      FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
    );
  `);

  return { mode: 'sqlite' };
}

export async function seedSampleDataIfEmpty() {
  const classes = await getClassesWithStats();
  const students = await getStudents({ sortBy: 'fullname' });

  const sampleClasses = ['CNTT-K18A', 'CNTT-K18B', 'KTPM-K18C'];
  const sampleStudents = [
    ['SV001', 'Nguyễn Minh Anh', 'anh.nm@edu.vn', '0901000001', 8.5, 0],
    ['SV002', 'Trần Quốc Bảo', 'bao.tq@edu.vn', '0901000002', 7.2, 0],
    ['SV003', 'Lê Thị Thuỳ Chi', 'chi.lt@edu.vn', '0901000003', 9.1, 0],
    ['SV004', 'Phạm Đức Dũng', 'dung.pd@edu.vn', '0901000004', 6.8, 0],
    ['SV005', 'Hoàng Ngọc Em', 'em.hn@edu.vn', '0901000005', 8.0, 0],
    ['SV006', 'Vũ Gia Huy', 'huy.vg@edu.vn', '0901000006', 7.7, 0],
    ['SV007', 'Đặng Khánh Linh', 'linh.dk@edu.vn', '0901000007', 9.4, 0],
    ['SV008', 'Bùi Tuấn Minh', 'minh.bt@edu.vn', '0901000008', 6.5, 1],
    ['SV009', 'Đỗ Phương Nam', 'nam.dp@edu.vn', '0901000009', 7.9, 1],
    ['SV010', 'Ngô Thanh Oanh', 'oanh.nt@edu.vn', '0901000010', 8.8, 1],
    ['SV011', 'Lý Hoàng Phúc', 'phuc.lh@edu.vn', '0901000011', 5.9, 1],
    ['SV012', 'Mai Diễm Quỳnh', 'quynh.md@edu.vn', '0901000012', 8.6, 1],
    ['SV013', 'Phan Anh Sơn', 'son.pa@edu.vn', '0901000013', 7.4, 1],
    ['SV014', 'Trịnh Mỹ Tâm', 'tam.tm@edu.vn', '0901000014', 9.0, 1],
    ['SV015', 'Đinh Quang Uy', 'uy.dq@edu.vn', '0901000015', 6.7, 2],
    ['SV016', 'Hồ Thảo Vy', 'vy.ht@edu.vn', '0901000016', 8.3, 2],
    ['SV017', 'Tạ Nhật Xuân', 'xuan.tn@edu.vn', '0901000017', 7.8, 2],
    ['SV018', 'Dương Hải Yến', 'yen.dh@edu.vn', '0901000018', 8.9, 2],
    ['SV019', 'Châu Đức Anh', 'anh.cd@edu.vn', '0901000019', 7.1, 2],
    ['SV020', 'Kiều Minh Châu', 'chau.km@edu.vn', '0901000020', 8.4, 2],
  ];

  if (classes.length === 0) {
    for (const name of sampleClasses) {
      await addClass(name);
    }
  }

  const updatedClasses = await getClassesWithStats();
  if (students.length === 0 && updatedClasses.length >= 3) {
    for (const [code, fullname, email, phone, score, idx] of sampleStudents) {
      const targetClass = updatedClasses[idx % updatedClasses.length];
      await addStudent({
        class_id: targetClass.id,
        code,
        fullname,
        email,
        phone,
        score,
      });
    }
  }
}

export async function getClassesWithStats() {
  const db = getDb();
  if (!db) {
    return fallbackState.classes.map((c) => {
      const list = fallbackState.students.filter((s) => s.class_id === c.id);
      const avg =
        list.length === 0
          ? 0
          : list.reduce((sum, s) => sum + Number(s.score), 0) / list.length;
      return {
        ...c,
        student_count: list.length,
        avg_score: Number(avg.toFixed(2)),
      };
    });
  }

  return db.getAllSync(`
    SELECT
      c.id,
      c.name,
      COUNT(s.id) AS student_count,
      ROUND(COALESCE(AVG(s.score), 0), 2) AS avg_score
    FROM classes c
    LEFT JOIN students s ON s.class_id = c.id
    GROUP BY c.id, c.name
    ORDER BY c.name ASC
  `);
}

export async function addClass(name) {
  const trimmed = String(name || '').trim();
  if (!trimmed) throw new Error('Tên lớp không được để trống.');

  const db = getDb();
  if (!db) {
    if (fallbackState.classes.some((c) => c.name.toLowerCase() === trimmed.toLowerCase())) {
      throw new Error('Tên lớp đã tồn tại.');
    }
    const id = Date.now() + Math.floor(Math.random() * 1000);
    fallbackState.classes.push({ id, name: trimmed });
    return id;
  }

  const result = db.runSync('INSERT INTO classes (name) VALUES (?);', [trimmed]);
  return result.lastInsertRowId;
}

export async function updateClass(id, name) {
  const trimmed = String(name || '').trim();
  if (!trimmed) throw new Error('Tên lớp không được để trống.');

  const db = getDb();
  if (!db) {
    fallbackState.classes = fallbackState.classes.map((c) =>
      c.id === id ? { ...c, name: trimmed } : c
    );
    return;
  }

  db.runSync('UPDATE classes SET name = ? WHERE id = ?;', [trimmed, id]);
}

export async function deleteClass(id) {
  const db = getDb();
  if (!db) {
    fallbackState.classes = fallbackState.classes.filter((c) => c.id !== id);
    fallbackState.students = fallbackState.students.filter((s) => s.class_id !== id);
    return;
  }

  db.runSync('DELETE FROM classes WHERE id = ?;', [id]);
}

export async function getStudents({ search = '', classId = 'ALL', sortBy = 'fullname' } = {}) {
  const db = getDb();
  const q = String(search || '').trim().toLowerCase();

  if (!db) {
    const classMap = new Map(fallbackState.classes.map((c) => [c.id, c.name]));
    return fallbackState.students
      .map((s) => ({ ...s, class_name: classMap.get(s.class_id) || '' }))
      .filter((s) => {
        const matchClass = classId === 'ALL' || Number(s.class_id) === Number(classId);
        const matchQuery =
          !q ||
          s.code.toLowerCase().includes(q) ||
          s.fullname.toLowerCase().includes(q);
        return matchClass && matchQuery;
      })
      .sort((a, b) =>
        sortBy === 'score'
          ? b.score - a.score
          : a.fullname.localeCompare(b.fullname, 'vi')
      );
  }

  const conditions = [];
  const params = [];

  if (classId !== 'ALL') {
    conditions.push('s.class_id = ?');
    params.push(Number(classId));
  }

  if (q) {
    conditions.push('(LOWER(s.code) LIKE ? OR LOWER(s.fullname) LIKE ?)');
    params.push(`%${q}%`, `%${q}%`);
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const orderBy =
    sortBy === 'score'
      ? 'ORDER BY s.score DESC, s.fullname ASC'
      : 'ORDER BY s.fullname COLLATE NOCASE ASC';

  return db.getAllSync(
    `
      SELECT
        s.id,
        s.class_id,
        c.name AS class_name,
        s.code,
        s.fullname,
        s.email,
        s.phone,
        s.score
      FROM students s
      INNER JOIN classes c ON c.id = s.class_id
      ${whereClause}
      ${orderBy};
    `,
    params
  );
}

function isDuplicateCode(code, excludeId = null) {
  const normalized = String(code || '').trim().toUpperCase();
  const db = getDb();

  if (!db) {
    return fallbackState.students.some(
      (s) => s.code.toUpperCase() === normalized && s.id !== excludeId
    );
  }

  const row = excludeId
    ? db.getFirstSync('SELECT id FROM students WHERE UPPER(code) = ? AND id != ?;', [
        normalized,
        excludeId,
      ])
    : db.getFirstSync('SELECT id FROM students WHERE UPPER(code) = ?;', [normalized]);

  return Boolean(row);
}

export async function addStudent(input) {
  const err = validateStudentInput(input);
  if (err) throw new Error(err);

  const code = input.code.trim().toUpperCase();
  if (isDuplicateCode(code)) {
    throw new Error(`Mã sinh viên "${code}" đã tồn tại.`);
  }

  const params = [
    Number(input.class_id),
    code,
    input.fullname.trim(),
    input.email.trim(),
    input.phone.trim(),
    Number(input.score),
  ];

  const db = getDb();
  if (!db) {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    fallbackState.students.push({
      id,
      class_id: params[0],
      code: params[1],
      fullname: params[2],
      email: params[3],
      phone: params[4],
      score: params[5],
    });
    return id;
  }

  const res = db.runSync(
    `
      INSERT INTO students (class_id, code, fullname, email, phone, score)
      VALUES (?, ?, ?, ?, ?, ?);
    `,
    params
  );
  return res.lastInsertRowId;
}

export async function updateStudent(id, input) {
  const err = validateStudentInput(input);
  if (err) throw new Error(err);

  const code = input.code.trim().toUpperCase();
  if (isDuplicateCode(code, id)) {
    throw new Error(`Mã sinh viên "${code}" đã tồn tại ở sinh viên khác.`);
  }

  const params = [
    Number(input.class_id),
    code,
    input.fullname.trim(),
    input.email.trim(),
    input.phone.trim(),
    Number(input.score),
    Number(id),
  ];

  const db = getDb();
  if (!db) {
    fallbackState.students = fallbackState.students.map((s) =>
      s.id === id
        ? {
            ...s,
            class_id: params[0],
            code: params[1],
            fullname: params[2],
            email: params[3],
            phone: params[4],
            score: params[5],
          }
        : s
    );
    return;
  }

  db.runSync(
    `
      UPDATE students
      SET class_id = ?, code = ?, fullname = ?, email = ?, phone = ?, score = ?
      WHERE id = ?;
    `,
    params
  );
}

export async function deleteStudent(id) {
  const db = getDb();
  if (!db) {
    fallbackState.students = fallbackState.students.filter((s) => s.id !== id);
    return;
  }

  db.runSync('DELETE FROM students WHERE id = ?;', [Number(id)]);
}
