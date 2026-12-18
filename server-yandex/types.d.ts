/** Типы данных конструктора: общие для сайта и будущего сервера. */
export interface CurriculumTopic { id: string; grade: number; title: string; vocabulary: string[]; grammar: string[]; source: string; notes?: string }
export interface Exercise {
  id: string; title: string; type: "game" | "interactive exercise" | "worksheet" | "other";
  grades: number[];                           // [] — класс на сайте не указан
  topics: string[]; vocabulary: string[]; grammar: string[];
  durationMinutes: [number, number] | null;   // null — время на сайте не указано
  url: string; description: string; source: string; isDemo: boolean;
}
export type StageKind = "warmup" | "intro" | "practice" | "consolidation" | "wrapup";
export interface Stage { id: string; kind: StageKind | "own"; title: string; minutes: number; text: string; exercises: { id: string; why: string }[]; ideas: { title: string; text: string; url: string; source: string }[] }
export interface LessonPlan {
  grade: number; topicId: string | null; topic: string; topicSource: string; durationMinutes: number; objective: string;
  stages: Stage[]; attachedExerciseIds: string[]; generatedMode: "demo" | "ai"; createdAt: string;
}
/** POST-запрос страницы к серверу. Данных о детях здесь нет и быть не должно. */
export interface PlanRequest {
  grade: 2 | 3; durationMinutes: 30 | 40 | 45 | 60; focus: string; level: "support" | "mixed" | "confident"; revision: boolean;
  topic: { id: string | null; title: string; vocabulary: string[]; grammar: string[] };
}
export interface PlanResponse { plan: LessonPlan; removed: number }   // removed — сколько неподтверждённых материалов и ссылок убрано
export interface PlanError { error: "bad_request" | "forbidden" | "too_many_requests" | "not_configured" | "model_unavailable" }
