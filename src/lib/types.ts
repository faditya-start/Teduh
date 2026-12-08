export type Emotion =
  | "senang"
  | "tenang"
  | "bingung"
  | "lelah"
  | "cemas"
  | "sedih"
  | "kesal"
  | "malu";

export const EMOTIONS: Record<Emotion, { emoji: string; label: string; negative: boolean }> = {
  senang: { emoji: "😊", label: "senang", negative: false },
  tenang: { emoji: "😌", label: "tenang", negative: false },
  bingung: { emoji: "😕", label: "bingung", negative: false },
  lelah: { emoji: "😮‍💨", label: "lelah", negative: true },
  cemas: { emoji: "😰", label: "cemas", negative: true },
  sedih: { emoji: "😢", label: "sedih", negative: true },
  kesal: { emoji: "😠", label: "kesal", negative: true },
  malu: { emoji: "😳", label: "malu", negative: true },
};

export type CheckInTag = "sekolah" | "teman" | "rumah" | "diri sendiri";
export const CHECKIN_TAGS: CheckInTag[] = ["sekolah", "teman", "rumah", "diri sendiri"];

export type Theme = "pertemanan" | "keluarga" | "akademik" | "diri sendiri" | "perundungan";

export type Level = "aman" | "pantau" | "temui" | "segera";

export interface Teacher {
  id: string;
  name: string;
}

export interface ClassRoom {
  id: string;
  code: string;
  name: string;
  teacherId: string;
}

export interface Student {
  id: string;
  nickname: string;
  classId: string;
  consent: { student: boolean; parent: boolean; parentName: string; at: string };
  simulated: boolean;
  joinedAt: string;
}

export interface CheckIn {
  id: string;
  studentId: string;
  at: string;
  emotion: Emotion;
  intensity: number; // 1..5
  tags: CheckInTag[];
}

export interface StorySession {
  id: string;
  studentId: string;
  startedAt: string;
  /** Siswa memilih per cerita: false = simpan sendiri, true = boleh dibaca guru BK */
  shared: boolean;
  emotionGuess: Emotion[];
  confirmedEmotion: Emotion | null;
  themes: Theme[];
}

export interface Message {
  id: string;
  sessionId: string;
  studentId: string;
  role: "student" | "assistant";
  text: string;
  at: string;
}

export interface PracticeLog {
  id: string;
  studentId: string;
  at: string;
  kind: "napas" | "grounding" | "tulis-ulang";
  before: number;
  after: number;
}

export interface Alert {
  id: string;
  studentId: string;
  at: string;
  category: string;
  triggerText: string;
  status: "baru" | "ditangani";
  handledAt?: string;
}

export interface CounselRequest {
  id: string;
  studentId: string;
  at: string;
  /** null = siswa memilih tidak menyebut alasan */
  reason: string | null;
  slots: string[];
  status: "baru" | "dijadwalkan";
  chosenSlot?: string;
}

export interface FollowUp {
  id: string;
  studentId: string;
  at: string;
  note: string;
  outcome: "selesai" | "lanjut" | "rujuk";
}

export interface Database {
  teachers: Teacher[];
  classes: ClassRoom[];
  students: Student[];
  checkIns: CheckIn[];
  sessions: StorySession[];
  messages: Message[];
  practices: PracticeLog[];
  alerts: Alert[];
  requests: CounselRequest[];
  followUps: FollowUp[];
  auditLog: { at: string; actor: string; action: string; target?: string }[];
}
