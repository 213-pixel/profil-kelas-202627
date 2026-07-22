/**
 * Google Sheets data fetching utility
 * Uses the public JSON API endpoint for real-time data access
 */

const SPREADSHEET_ID = "1N5-qwTq8Be7UrUeNYdJdAgH-OzV3gc76In5V1Lni_tM";
const BASE_URL = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq`;

interface SheetResponse {
  version: string;
  reqId: string;
  status: string;
  table: {
    cols: Array<{ id: string; label: string; type: string }>;
    rows: Array<{ c: Array<{ v: unknown; f?: string } | null> }>;
  };
}

/**
 * Parse the Google Visualization API response
 * The response is wrapped in a callback: google.visualization.Query.setResponse({...});
 */
function parseSheetResponse(rawText: string): SheetResponse {
  // Remove the callback wrapper
  const jsonStr = rawText
    .replace(/^\/\*O_o\*\/\n/, "")
    .replace(/google\.visualization\.Query\.setResponse\(/, "")
    .replace(/\);$/, "");

  return JSON.parse(jsonStr);
}

/**
 * Fetch data from a specific sheet
 */
export async function fetchSheetData(sheetName: string): Promise<unknown[][]> {
  try {
    const response = await fetch(`${BASE_URL}?tqx=out:json&sheet=${encodeURIComponent(sheetName)}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch sheet ${sheetName}: ${response.statusText}`);
    }

    const text = await response.text();
    const parsed = parseSheetResponse(text);

    if (parsed.status !== "ok") {
      throw new Error(`Sheet API error: ${parsed.status}`);
    }

    // Convert rows to 2D array, extracting values
    const rows = parsed.table.rows.map((row) =>
      row.c.map((cell) => (cell ? cell.v : null))
    );

    return rows;
  } catch (error) {
    console.error(`Error fetching sheet ${sheetName}:`, error);
    throw error;
  }
}

/**
 * Fetch and parse Setting sheet (school info)
 */
export async function getSchoolSettings() {
  const rows = await fetchSheetData("Setting");
  if (rows.length < 2) return null;

  const headers = rows[0];
  const data = rows[1];

  return {
    schoolName: data[0] || "",
    address: data[1] || "",
    teacherName: data[2] || "",
    teacherNIP: data[3] || "",
    principalName: data[4] || "",
    principalNIP: data[5] || "",
  };
}

/**
 * Fetch and parse Siswa sheet (students)
 */
export async function getStudents() {
  const rows = await fetchSheetData("Siswa");
  if (rows.length < 2) return [];

  const headers = rows[0];
  const students = rows.slice(1).map((row) => ({
    id: row[0],
    noUrut: row[1],
    name: row[2],
    class: row[3],
    nis: row[4],
    nisn: row[5],
    gender: row[6],
    birthPlace: row[7],
    birthDate: row[8],
    religion: row[9],
    address: row[10],
    status: row[11],
    notes: row[12],
    fatherName: row[13],
    fatherJob: row[14],
    fatherPhone: row[15],
    motherName: row[16],
    motherJob: row[17],
    motherPhone: row[18],
    parentAddress: row[19],
    parentNotes: row[20],
  }));

  return students;
}

/**
 * Fetch and parse Mapel sheet (subjects)
 */
export async function getSubjects() {
  const rows = await fetchSheetData("Mapel");
  if (rows.length < 2) return [];

  const subjects = rows.slice(1).map((row) => ({
    id: row[0],
    name: row[1],
  }));

  return subjects;
}

/**
 * Fetch and parse Absensi sheet (attendance)
 */
export async function getAttendance() {
  const rows = await fetchSheetData("Absensi");
  if (rows.length < 2) return [];

  const attendance = rows.slice(1).map((row) => ({
    id: row[0],
    timestamp: row[1],
    date: row[2],
    class: row[3],
    subject: row[4],
    noUrut: row[5],
    studentName: row[6],
    status: row[7], // Hadir, Sakit, Izin, Alpha
  }));

  return attendance;
}

/**
 * Fetch and parse Nilai sheet (scores)
 */
export async function getScores() {
  const rows = await fetchSheetData("Nilai");
  if (rows.length < 2) return [];

  const scores = rows.slice(1).map((row) => ({
    id: row[0],
    timestamp: row[1],
    date: row[2],
    class: row[3],
    subject: row[4],
    category: row[5],
    noUrut: row[6],
    studentName: row[7],
    score: row[8],
    chapter: row[9],
    learningObjective: row[10],
    form: row[11],
  }));

  return scores;
}

/**
 * Fetch and parse Jadwal sheet (schedule)
 */
export async function getSchedule() {
  const rows = await fetchSheetData("Jadwal");
  if (rows.length < 2) return [];

  const schedule = rows.slice(1).map((row) => ({
    id: row[0],
    day: row[1],
    startTime: row[2],
    endTime: row[3],
    subject: row[4],
    class: row[5],
  }));

  return schedule;
}

/**
 * Fetch and parse Jurnal sheet (journal)
 */
export async function getJournal() {
  const rows = await fetchSheetData("Jurnal");
  if (rows.length < 2) return [];

  const journal = rows.slice(1).map((row) => ({
    id: row[0],
    timestamp: row[1],
    date: row[2],
    hour: row[3],
    class: row[4],
    subject: row[5],
    topic: row[6],
    activity: row[7],
    notes: row[8],
  }));

  return journal;
}
