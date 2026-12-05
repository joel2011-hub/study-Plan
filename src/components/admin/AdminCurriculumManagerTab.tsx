"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Award,
  BookOpen,
  CalendarPlus,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Database,
  Edit3,
  Eye,
  EyeOff,
  Layers,
  Plus,
  RefreshCw,
  Save,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Progress } from "@/src/components/ui/progress";
import { CURRICULUM_TOPICS, GRADE7_STANDARDS, LESSONS, SUBJECTS } from "@/src/data/curriculum";
import {
  syncAllCurriculumBatchesToFirestore,
  syncSubjectCurriculumBatchToFirestore,
  type StudentAuditLog,
} from "@/src/lib/firebase";
import type {
  CurriculumSubtopic,
  CurriculumTopic,
  Difficulty,
  Lesson,
  ProgressionStage,
  SubjectId,
  UserProgressState,
} from "@/src/types/study";
import {
  getLessonMissingFields,
  planSubjectCurriculumSyncBatches,
  verifyCurriculumCompleteness,
} from "@/src/utils/curriculumVerification";
import {
  MAX_DAILY_STUDY_MINUTES,
  getSubjectDisplayName,
  validateDailyAllocations,
  type StudentAccount,
  type StudentPlanner,
} from "@/src/utils/plannerEngine";

interface AdminCurriculumManagerTabProps {
  topics: CurriculumTopic[];
  lessons: Lesson[];
  persistedTopics?: CurriculumTopic[];
  persistedLessons?: Lesson[];
  progress: UserProgressState;
  students: StudentAccount[];
  planners: StudentPlanner[];
  auditLogs: StudentAuditLog[];
  adminEmail: string;
  onSaveTopic: (topic: CurriculumTopic) => Promise<CurriculumTopic>;
  onDeleteTopic: (topicId: string) => Promise<void>;
  onSaveLesson: (lesson: Lesson) => Promise<Lesson>;
  onDeleteLesson: (lessonId: string) => Promise<void>;
  onSavePlanner: (planner: StudentPlanner) => Promise<StudentPlanner>;
  onNotifyStudent: (
    studentId: string,
    title: string,
    message: string,
    actionSection?: "planner" | "goals",
  ) => Promise<void>;
  onShowToast: (msg: string) => void;
}

interface LessonDraftState {
  id: string;
  isNew: boolean;
  subjectId: SubjectId;
  unitId: string;
  topicId: string;
  subtopicId: string;
  sequenceOrder: number;
  progressionStage: ProgressionStage;
  difficulty: Difficulty;
  estimatedMinutes: number;
  published: boolean;
  standardsText: string;
  title: string;
  summary: string;
  learningObjectivesText: string;
  prerequisiteKnowledgeText: string;
  vocabularyJsonText: string;
  sectionHeading: string;
  sectionParagraphsText: string;
  calloutTitle: string;
  calloutBody: string;
  workedExampleTitle: string;
  workedExampleProblem: string;
  workedExampleStepsText: string;
  workedExampleAnswer: string;
  realWorldText: string;
  commonMistakeText: string;
  commonCorrectionText: string;
  guidedPrompt: string;
  guidedHint: string;
  guidedSolution: string;
  independentPrompt: string;
  independentAnswerKey: string;
  criticalThinkingText: string;
  homeworkTitle: string;
  homeworkInstructions: string;
  homeworkDeliverablesText: string;
  homeworkMinutes: number;
  reviewQuestion: string;
  reviewOptionsText: string;
  reviewCorrectIndex: number;
  reviewExplanation: string;
  extraAssessQuestion: string;
  extraAssessOptionsText: string;
  extraAssessCorrectIndex: number;
  extraAssessExplanation: string;
  lessonSummary: string;
}

function splitNonEmptyLines(text: string): string[] {
  return text
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

function createDraftFromLesson(lesson: Lesson, isNew = false): LessonDraftState {
  const firstSec = lesson.sections[0];
  const firstEx = lesson.workedExamples?.[0];
  const firstMistake = lesson.commonMistakes?.[0];
  const firstGuided = lesson.guidedPractice?.[0];
  const firstIndep = lesson.independentPractice?.[0];
  const secondAssess =
    lesson.assessmentItems && lesson.assessmentItems.length > 1
      ? lesson.assessmentItems[1]
      : lesson.assessmentItems?.[0];

  return {
    id: lesson.id,
    isNew,
    subjectId: lesson.subjectId,
    unitId: lesson.unitId,
    topicId: lesson.topicId || "",
    subtopicId: lesson.subtopicId || "",
    sequenceOrder: lesson.sequenceOrder ?? 1,
    progressionStage: lesson.progressionStage || "intermediate",
    difficulty: lesson.difficulty,
    estimatedMinutes: lesson.estimatedMinutes,
    published: lesson.published !== false,
    standardsText: (lesson.standards || []).join(", "),
    title: lesson.title,
    summary: lesson.summary,
    learningObjectivesText: (lesson.learningObjectives || []).join("\n"),
    prerequisiteKnowledgeText: (lesson.prerequisiteKnowledge || []).join("\n"),
    vocabularyJsonText: (lesson.keyVocabulary || [])
      .map((v) => `${v.term} :: ${v.definition}`)
      .join("\n"),
    sectionHeading: firstSec?.heading || "Core Concept & Explanation",
    sectionParagraphsText: (firstSec?.paragraphs || []).join("\n\n"),
    calloutTitle: firstSec?.calloutTitle || "",
    calloutBody: firstSec?.calloutBody || "",
    workedExampleTitle: firstEx?.title || "Worked Example",
    workedExampleProblem: firstEx?.problem || "",
    workedExampleStepsText: (firstEx?.steps || []).join("\n"),
    workedExampleAnswer: firstEx?.finalAnswer || "",
    realWorldText: (lesson.realWorldApplications || []).join("\n"),
    commonMistakeText: firstMistake?.mistake || "",
    commonCorrectionText: firstMistake?.correction || "",
    guidedPrompt: firstGuided?.prompt || "",
    guidedHint: firstGuided?.hint || "",
    guidedSolution: firstGuided?.solution || "",
    independentPrompt: firstIndep?.prompt || "",
    independentAnswerKey: firstIndep?.answerKey || "",
    criticalThinkingText: (lesson.criticalThinkingQuestions || []).join("\n"),
    homeworkTitle: lesson.homework?.title || "Practice & Reflection Assignment",
    homeworkInstructions: lesson.homework?.instructions || "",
    homeworkDeliverablesText: (lesson.homework?.deliverables || []).join("\n"),
    homeworkMinutes: lesson.homework?.estimatedMinutes || 15,
    reviewQuestion: lesson.reviewCheck?.question || "",
    reviewOptionsText: (lesson.reviewCheck?.options || []).join("\n"),
    reviewCorrectIndex: lesson.reviewCheck?.correctIndex ?? 0,
    reviewExplanation: lesson.reviewCheck?.explanation || "",
    extraAssessQuestion: secondAssess?.question || "",
    extraAssessOptionsText: (secondAssess?.options || []).join("\n"),
    extraAssessCorrectIndex: secondAssess?.correctIndex ?? 0,
    extraAssessExplanation: secondAssess?.explanation || "",
    lessonSummary: lesson.lessonSummary || "",
  };
}

function buildLessonFromDraft(
  draft: LessonDraftState,
  topics: CurriculumTopic[],
  existingLesson?: Lesson,
): Lesson {
  const topicObj = topics.find((t) => t.id === draft.topicId);
  const subtopicObj = topicObj?.subtopics.find((s) => s.id === draft.subtopicId);
  const standards = draft.standardsText
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const keyVocabulary = splitNonEmptyLines(draft.vocabularyJsonText).map((line) => {
    const [term, ...rest] = line.split("::");
    return {
      term: (term || "Key Term").trim(),
      definition: rest.join("::").trim() || "Grade 7 curriculum term.",
    };
  });

  const mainParagraphs = draft.sectionParagraphsText
    .split("\n\n")
    .map((p) => p.trim())
    .filter(Boolean);
  const extraSections = existingLesson?.sections.slice(1) || [];
  const primarySection = {
    heading: draft.sectionHeading.trim() || "Core Concept & Explanation",
    paragraphs: mainParagraphs.length > 0 ? mainParagraphs : [draft.summary.trim()],
    ...(draft.calloutTitle.trim() && draft.calloutBody.trim()
      ? {
          calloutTitle: draft.calloutTitle.trim(),
          calloutBody: draft.calloutBody.trim(),
          calloutTone: "info" as const,
        }
      : {}),
  };

  const reviewOptions = splitNonEmptyLines(draft.reviewOptionsText);
  const safeReviewOptions =
    reviewOptions.length >= 2 ? reviewOptions : ["Option A", "Option B"];
  const reviewCheck = {
    question: draft.reviewQuestion.trim(),
    options: safeReviewOptions,
    correctIndex: Math.max(
      0,
      Math.min(safeReviewOptions.length - 1, draft.reviewCorrectIndex),
    ),
    explanation: draft.reviewExplanation.trim(),
  };

  const assessOpts = splitNonEmptyLines(draft.extraAssessOptionsText);
  const assessmentItems =
    draft.extraAssessQuestion.trim() && assessOpts.length >= 2 && draft.extraAssessExplanation.trim()
      ? [
          reviewCheck,
          {
            question: draft.extraAssessQuestion.trim(),
            options: assessOpts,
            correctIndex: Math.max(
              0,
              Math.min(assessOpts.length - 1, draft.extraAssessCorrectIndex),
            ),
            explanation: draft.extraAssessExplanation.trim(),
          },
        ]
      : [reviewCheck];

  const remainingMistakes = existingLesson?.commonMistakes?.slice(1) || [];
  const remainingGuided = existingLesson?.guidedPractice?.slice(1) || [];
  const remainingIndep = existingLesson?.independentPractice?.slice(1) || [];
  const remainingExamples = existingLesson?.workedExamples?.slice(1) || [];

  return {
    ...(existingLesson || {}),
    id: draft.id.trim() || `${draft.subjectId}-lesson-${Date.now()}`,
    subjectId: draft.subjectId,
    unitId: draft.unitId,
    topicId: draft.topicId || undefined,
    topicTitle: topicObj?.title || existingLesson?.topicTitle,
    subtopicId: draft.subtopicId || undefined,
    subtopicTitle: subtopicObj?.title || existingLesson?.subtopicTitle,
    sequenceOrder: Math.max(1, Number(draft.sequenceOrder) || 1),
    progressionStage: draft.progressionStage,
    standards,
    published: draft.published,
    title: draft.title.trim(),
    summary: draft.summary.trim(),
    difficulty: draft.difficulty,
    estimatedMinutes: Math.max(5, Math.min(90, Number(draft.estimatedMinutes) || 20)),
    learningObjectives: splitNonEmptyLines(draft.learningObjectivesText),
    prerequisiteKnowledge: splitNonEmptyLines(draft.prerequisiteKnowledgeText),
    keyVocabulary,
    sections: [primarySection, ...extraSections],
    workedExamples: [
      {
        title: draft.workedExampleTitle.trim(),
        problem: draft.workedExampleProblem.trim(),
        steps: splitNonEmptyLines(draft.workedExampleStepsText),
        finalAnswer: draft.workedExampleAnswer.trim(),
      },
      ...remainingExamples,
    ],
    realWorldApplications: splitNonEmptyLines(draft.realWorldText),
    commonMistakes: [
      {
        mistake: draft.commonMistakeText.trim(),
        correction: draft.commonCorrectionText.trim(),
      },
      ...remainingMistakes,
    ],
    guidedPractice: [
      {
        prompt: draft.guidedPrompt.trim(),
        hint: draft.guidedHint.trim(),
        solution: draft.guidedSolution.trim(),
      },
      ...remainingGuided,
    ],
    independentPractice: [
      {
        prompt: draft.independentPrompt.trim(),
        answerKey: draft.independentAnswerKey.trim(),
      },
      ...remainingIndep,
    ],
    criticalThinkingQuestions: splitNonEmptyLines(draft.criticalThinkingText),
    homework: {
      title: draft.homeworkTitle.trim(),
      instructions: draft.homeworkInstructions.trim(),
      deliverables: splitNonEmptyLines(draft.homeworkDeliverablesText),
      estimatedMinutes: Math.max(5, Math.min(90, Number(draft.homeworkMinutes) || 15)),
    },
    reviewCheck,
    assessmentItems,
    lessonSummary: draft.lessonSummary.trim(),
  };
}

export function AdminCurriculumManagerTab({
  topics,
  lessons,
  persistedTopics = [],
  persistedLessons = [],
  progress,
  students,
  planners,
  auditLogs,
  adminEmail,
  onSaveTopic,
  onDeleteTopic,
  onSaveLesson,
  onDeleteLesson,
  onSavePlanner,
  onNotifyStudent,
  onShowToast,
}: AdminCurriculumManagerTabProps) {
  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId>("mathematics");
  const [searchQuery, setSearchQuery] = useState("");
  const [showGapDetails, setShowGapDetails] = useState(false);
  const [assignStudentId, setAssignStudentId] = useState<string>(
    students[0]?.studentId || "marie",
  );
  const [collapsedUnits, setCollapsedUnits] = useState<Record<string, boolean>>({});
  const [isSyncingBatches, setIsSyncingBatches] = useState(false);
  const [syncingSubjectId, setSyncingSubjectId] = useState<SubjectId | null>(null);
  const [syncProgressNote, setSyncProgressNote] = useState<string | null>(null);
  const [confirmDeleteTopicId, setConfirmDeleteTopicId] = useState<string | null>(null);
  const [confirmDeleteLessonId, setConfirmDeleteLessonId] = useState<string | null>(null);

  // Topic Editor Modal
  const [editingTopic, setEditingTopic] = useState<CurriculumTopic | null>(null);
  const [isSavingTopic, setIsSavingTopic] = useState(false);

  // Lesson Editor Modal
  const [lessonDraft, setLessonDraft] = useState<LessonDraftState | null>(null);
  const [isSavingLesson, setIsSavingLesson] = useState(false);

  // Live Completeness Verification Report (never hardcoded!)
  const coverageReport = useMemo(
    () =>
      verifyCurriculumCompleteness({
        subjects: SUBJECTS,
        topics,
        lessons,
        standards: GRADE7_STANDARDS,
      }),
    [topics, lessons],
  );

  // Live Database Batch Sync Status (completed vs remaining subjects)
  const batchSyncPlan = useMemo(
    () =>
      planSubjectCurriculumSyncBatches({
        subjects: SUBJECTS,
        baseTopics: CURRICULUM_TOPICS,
        baseLessons: LESSONS,
        persistedTopics,
        persistedLessons,
      }),
    [persistedTopics, persistedLessons],
  );

  const persistedTopicIdSet = useMemo(
    () => new Set(persistedTopics.map((t) => t.id)),
    [persistedTopics],
  );
  const persistedLessonIdSet = useMemo(
    () => new Set(persistedLessons.map((l) => l.id)),
    [persistedLessons],
  );

  const handleSyncSingleSubjectBatch = async (subjectId: SubjectId) => {
    const plan = batchSyncPlan.subjectBatches.find((b) => b.subjectId === subjectId);
    if (!plan || plan.isFullyPersisted || isSyncingBatches) return;
    setIsSyncingBatches(true);
    setSyncingSubjectId(subjectId);
    setSyncProgressNote(`Saving ${plan.subjectName} (${plan.missingTopics.length} topics, ${plan.missingLessons.length} lessons)...`);
    try {
      const res = await syncSubjectCurriculumBatchToFirestore(
        subjectId,
        plan.missingTopics,
        plan.missingLessons,
      );
      setSyncProgressNote(
        res.syncedToCloud
          ? `Synced ${plan.subjectName}: ${res.topicsWritten} topics & ${res.lessonsWritten} lessons written to Firestore.`
          : `Saved ${plan.subjectName} locally (${res.topicsWritten} topics, ${res.lessonsWritten} lessons).`,
      );
      onShowToast(`Saved ${plan.subjectName} Grade 7 curriculum batch.`);
    } finally {
      setSyncingSubjectId(null);
      setIsSyncingBatches(false);
    }
  };

  const handleSyncAllRemainingBatches = async () => {
    if (batchSyncPlan.isDatabaseFullySynced || isSyncingBatches) return;
    setIsSyncingBatches(true);
    setSyncProgressNote("Starting sequential subject-by-subject database sync...");
    try {
      const result = await syncAllCurriculumBatchesToFirestore({
        subjects: SUBJECTS,
        baseTopics: CURRICULUM_TOPICS,
        baseLessons: LESSONS,
        persistedTopics,
        persistedLessons,
        onSubjectProgress: (status) => {
          setSyncingSubjectId(status.subjectId);
          setSyncProgressNote(
            `Saved ${status.subjectName} (${status.completedSubjects}/${status.totalSubjects} subjects) — +${status.topicsWritten} topics, +${status.lessonsWritten} lessons`,
          );
        },
      });
      setSyncProgressNote(
        `Database sync complete: ${result.completedSubjectsCount}/${result.totalSubjects} subjects fully populated.`,
      );
      onShowToast(
        `Populated ${result.completedSubjectsCount}/${result.totalSubjects} Grade 7 subjects in database.`,
      );
    } finally {
      setSyncingSubjectId(null);
      setIsSyncingBatches(false);
    }
  };

  const selectedSubject =
    SUBJECTS.find((s) => s.id === selectedSubjectId) || SUBJECTS[0];
  const selectedSubjectReport =
    coverageReport.subjectReports.find((r) => r.subjectId === selectedSubject.id) ||
    coverageReport.subjectReports[0];

  const subjectTopics = useMemo(
    () =>
      topics
        .filter((t) => t.subjectId === selectedSubject.id)
        .sort((a, b) => a.order - b.order),
    [topics, selectedSubject.id],
  );

  const subjectLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return lessons
      .filter((l) => l.subjectId === selectedSubject.id && !l.isCustom)
      .filter((l) => {
        if (!q) return true;
        return `${l.title} ${l.summary} ${l.topicTitle ?? ""} ${l.subtopicTitle ?? ""} ${(l.standards ?? []).join(" ")}`
          .toLowerCase()
          .includes(q);
      })
      .sort((a, b) => (a.sequenceOrder ?? 9999) - (b.sequenceOrder ?? 9999));
  }, [lessons, selectedSubject.id, searchQuery]);

  const draftPreviewMissing = useMemo(() => {
    if (!lessonDraft) return [];
    const candidate = buildLessonFromDraft(
      lessonDraft,
      topics,
      lessons.find((l) => l.id === lessonDraft.id),
    );
    return getLessonMissingFields(candidate);
  }, [lessonDraft, topics, lessons]);

  const handleTogglePublish = async (lesson: Lesson) => {
    const nextPublished = lesson.published === false;
    await onSaveLesson({
      ...lesson,
      published: nextPublished,
    });
    onShowToast(
      nextPublished
        ? `Published "${lesson.title}" to student portal.`
        : `Unpublished "${lesson.title}" (flagged in coverage report).`,
    );
  };

  const handleAssignLessonToStudent = async (lesson: Lesson) => {
    const student =
      students.find((s) => s.studentId === assignStudentId) ||
      students[0] || {
        studentId: "marie",
        name: progress.preferences.studentName || "Marie",
        email: "",
        grade: "Grade 7",
      };

    const existingPlanner = planners.find((p) => p.studentId === student.studentId);
    const todayKey = new Date().toISOString().slice(0, 10);
    const twoWeeks = new Date();
    twoWeeks.setDate(twoWeeks.getDate() + 14);
    const endDate = twoWeeks.toISOString().slice(0, 10);

    const baseAllocations = existingPlanner?.subjectAllocations.length
      ? [...existingPlanner.subjectAllocations]
      : [
          {
            subjectId: lesson.subjectId,
            subjectName: getSubjectDisplayName(lesson.subjectId),
            dailyMinutes: Math.min(45, MAX_DAILY_STUDY_MINUTES),
          },
        ];

    const hasSubjAlloc = baseAllocations.some((a) => a.subjectId === lesson.subjectId);
    const currentSum = baseAllocations.reduce((s, a) => s + a.dailyMinutes, 0);
    if (!hasSubjAlloc && currentSum < MAX_DAILY_STUDY_MINUTES) {
      baseAllocations.push({
        subjectId: lesson.subjectId,
        subjectName: getSubjectDisplayName(lesson.subjectId),
        dailyMinutes: Math.min(30, MAX_DAILY_STUDY_MINUTES - currentSum),
      });
    }

    const validation = validateDailyAllocations(
      baseAllocations,
      existingPlanner?.startDate || todayKey,
      existingPlanner?.endDate || endDate,
    );
    if (!validation.valid) {
      onShowToast(validation.error || "Cannot exceed 180 minutes/day.");
      return;
    }

    const newTask = {
      id: `ptask-curr-${lesson.id}-${Date.now().toString(36)}`,
      subjectId: lesson.subjectId,
      subjectName: getSubjectDisplayName(lesson.subjectId),
      title: lesson.title,
      learningObjective:
        lesson.learningObjectives[0] || `Complete Grade 7 lesson: ${lesson.title}`,
      durationMinutes: Math.max(10, Math.min(60, lesson.estimatedMinutes || 25)),
      scheduledDate: todayKey,
      dueDate: existingPlanner?.endDate || endDate,
      completed: false,
    };

    const nextPlanner: StudentPlanner = existingPlanner
      ? {
          ...existingPlanner,
          subjectAllocations: baseAllocations,
          totalDailyMinutes: validation.totalMinutes,
          tasks: [newTask, ...existingPlanner.tasks],
          lastUpdatedSummary: `Assigned lesson "${lesson.title}".`,
        }
      : {
          id: `planner-${student.studentId}`,
          studentId: student.studentId,
          studentName: student.name,
          studentEmail: student.email,
          title: `${student.name}'s Grade 7 Study Plan`,
          status: "active",
          startDate: todayKey,
          endDate,
          maxDailyMinutes: MAX_DAILY_STUDY_MINUTES,
          totalDailyMinutes: validation.totalMinutes,
          subjectAllocations: baseAllocations,
          tasks: [newTask],
          weeklyGoals: [
            {
              id: `wgoal-${Date.now()}`,
              title: `Complete assigned ${getSubjectDisplayName(lesson.subjectId)} lesson`,
              targetSessions: 4,
              targetMinutes: 180,
              completedSessions: 0,
            },
          ],
          assignedBy: adminEmail,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          lastUpdatedSummary: `Assigned "${lesson.title}".`,
        };

    await onSavePlanner(nextPlanner);
    await onNotifyStudent(
      student.studentId,
      "New Grade 7 Lesson Assigned",
      `Your educator assigned "${lesson.title}" (${getSubjectDisplayName(lesson.subjectId)}) to your daily study planner.`,
      "planner",
    );
    onShowToast(`Assigned "${lesson.title}" to ${student.name}'s planner.`);
  };

  const handleOpenNewTopic = (unitId: string) => {
    const unitTopics = subjectTopics.filter((t) => t.unitId === unitId);
    setEditingTopic({
      id: `topic-${selectedSubject.id}-${Date.now().toString(36)}`,
      subjectId: selectedSubject.id,
      unitId,
      title: "",
      description: "",
      order: unitTopics.length + 1,
      subtopics: [
        {
          id: `sub-${selectedSubject.id}-${Date.now().toString(36)}`,
          title: "",
          order: 1,
          standardCodes: [],
        },
      ],
    });
  };

  const handleOpenNewLesson = (unitId?: string, topic?: CurriculumTopic, subtopic?: CurriculumSubtopic) => {
    const targetUnitId = unitId || selectedSubject.units[0]?.id || "";
    const unitTopics = subjectTopics.filter((t) => t.unitId === targetUnitId);
    const targetTopic = topic || unitTopics[0];
    const targetSub = subtopic || targetTopic?.subtopics[0];
    const nextSeq =
      lessons.filter((l) => l.subjectId === selectedSubject.id).length + 1;

    const blankLesson: Lesson = {
      id: `${selectedSubject.id}-lesson-${Date.now().toString(36)}`,
      subjectId: selectedSubject.id,
      unitId: targetUnitId,
      topicId: targetTopic?.id,
      topicTitle: targetTopic?.title,
      subtopicId: targetSub?.id,
      subtopicTitle: targetSub?.title,
      sequenceOrder: nextSeq,
      progressionStage: "intermediate",
      standards: targetSub?.standardCodes || [],
      published: true,
      title: targetSub ? `${targetSub.title} — Grade 7 Lesson` : "",
      summary: "",
      difficulty: "grade-level",
      estimatedMinutes: 25,
      learningObjectives: [""],
      prerequisiteKnowledge: [""],
      keyVocabulary: [{ term: "", definition: "" }],
      sections: [{ heading: "Core Explanation", paragraphs: [""] }],
      workedExamples: [
        { title: "Step-by-Step Worked Example", problem: "", steps: [""], finalAnswer: "" },
      ],
      realWorldApplications: [""],
      commonMistakes: [{ mistake: "", correction: "" }],
      guidedPractice: [{ prompt: "", hint: "", solution: "" }],
      independentPractice: [{ prompt: "", answerKey: "" }],
      criticalThinkingQuestions: [""],
      homework: {
        title: "Homework Practice",
        instructions: "",
        deliverables: [""],
        estimatedMinutes: 15,
      },
      reviewCheck: {
        question: "",
        options: ["", "", "", ""],
        correctIndex: 0,
        explanation: "",
      },
      assessmentItems: [],
      lessonSummary: "",
    };

    setLessonDraft(createDraftFromLesson(blankLesson, true));
  };

  const handleSaveTopicModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTopic || !editingTopic.title.trim()) {
      onShowToast("Topic title is required.");
      return;
    }
    const cleanSubs = editingTopic.subtopics
      .filter((s) => s.title.trim().length > 0)
      .map((s, idx) => ({
        ...s,
        id: s.id || `sub-${editingTopic.id}-${idx + 1}`,
        title: s.title.trim(),
        order: idx + 1,
      }));
    setIsSavingTopic(true);
    try {
      await onSaveTopic({
        ...editingTopic,
        subtopics: cleanSubs,
      });
      setEditingTopic(null);
      onShowToast(`Saved topic "${editingTopic.title}" (${cleanSubs.length} subtopics).`);
    } finally {
      setIsSavingTopic(false);
    }
  };

  const handleSaveLessonModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonDraft) return;
    if (!lessonDraft.title.trim() || !lessonDraft.summary.trim()) {
      onShowToast("Please enter a lesson title and overview.");
      return;
    }
    setIsSavingLesson(true);
    try {
      const existing = lessons.find((l) => l.id === lessonDraft.id);
      const built = buildLessonFromDraft(lessonDraft, topics, existing);
      await onSaveLesson(built);
      setLessonDraft(null);
      onShowToast(`Saved lesson "${built.title}".`);
    } finally {
      setIsSavingLesson(false);
    }
  };

  // Student Completion & Assessment Monitoring for Selected Subject
  const studentSubjectLessonsDone = subjectLessons.filter((l) =>
    progress.completedLessonIds.includes(l.id),
  );
  const subjectUnitQuizScores = selectedSubject.units
    .map((u) => ({
      unit: u,
      score: progress.quizHighScores[u.id],
    }))
    .filter((entry): entry is { unit: (typeof selectedSubject.units)[number]; score: number } =>
      typeof entry.score === "number",
    );
  const subjectTests = progress.testHistory.filter(
    (t) => t.subjectId === selectedSubject.id || t.subjectId === "mixed",
  );
  const subjectAuditLogs = auditLogs.filter((a) => a.subjectId === selectedSubject.id);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Grade 7 Curriculum Manager & Internal Coverage Report
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Comprehensive Grade 7 US curriculum across all 11 configured subjects (CCSS, NGSS, CSTA, NCAS, NAfME, ACTFL, SHAPE, noting state-level variation).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => handleOpenNewTopic(selectedSubject.units[0]?.id || "")}
            className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-200 text-xs gap-1.5"
          >
            <Plus className="w-3.5 h-3.5 text-cyan-400" />
            <span>Add Topic</span>
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={() => handleOpenNewLesson()}
            className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Missing Lesson</span>
          </Button>
        </div>
      </div>

      {/* Live Internal Curriculum Coverage Verification Report */}
      <Card
        className={`border shadow-xl ${
          coverageReport.isComplete
            ? "bg-zinc-950 border-emerald-900/60"
            : "bg-zinc-950 border-amber-800/70"
        }`}
      >
        <CardHeader className="border-b border-zinc-900 pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                {coverageReport.isComplete ? (
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                )}
                <CardTitle className="text-base font-semibold text-white">
                  Internal Curriculum Coverage Report —{" "}
                  <span
                    className={
                      coverageReport.isComplete ? "text-emerald-400" : "text-amber-400"
                    }
                  >
                    {coverageReport.isComplete
                      ? `${coverageReport.overallCoveragePercent}% Verified Complete`
                      : `${coverageReport.overallCoveragePercent}% Coverage (Action Required)`}
                  </span>
                </CardTitle>
              </div>
              <CardDescription className="text-xs text-zinc-400">
                Programmatically verifies every subject, unit, topic, subtopic, 15-section lesson completeness, publish status, and US Grade 7 standard.
              </CardDescription>
            </div>

            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setShowGapDetails((v) => !v)}
              className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-200 text-xs shrink-0"
            >
              {showGapDetails ? "Hide Standards & Gap Audit" : "Inspect Standards & Gaps"}
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-5 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 tabular-nums">
            <div className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800">
              <p className="text-[11px] font-mono uppercase text-zinc-400">Total Units</p>
              <p className="text-xl font-bold text-white mt-0.5">{coverageReport.totalUnits}</p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800">
              <p className="text-[11px] font-mono uppercase text-zinc-400">Total Topics</p>
              <p className="text-xl font-bold text-white mt-0.5">{coverageReport.totalTopics}</p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800">
              <p className="text-[11px] font-mono uppercase text-zinc-400">Total Subtopics</p>
              <p className="text-xl font-bold text-white mt-0.5">{coverageReport.totalSubtopics}</p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800">
              <p className="text-[11px] font-mono uppercase text-zinc-400">Total Lessons</p>
              <p className="text-xl font-bold text-emerald-400 mt-0.5">
                {coverageReport.totalLessons}
              </p>
              <p className="text-[10px] text-zinc-500">
                {coverageReport.publishedLessons} published
              </p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800">
              <p className="text-[11px] font-mono uppercase text-zinc-400">Standards Done</p>
              <p className="text-xl font-bold text-cyan-400 mt-0.5">
                {coverageReport.completedStandards.length} / {GRADE7_STANDARDS.length}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800">
              <p className="text-[11px] font-mono uppercase text-zinc-400">Flagged Gaps</p>
              <p
                className={`text-xl font-bold mt-0.5 ${
                  coverageReport.incompleteUnits.length +
                    coverageReport.missingStandards.length +
                    coverageReport.incompleteLessons.length >
                  0
                    ? "text-amber-400"
                    : "text-emerald-400"
                }`}
              >
                {coverageReport.incompleteUnits.length} units
              </p>
              <p className="text-[10px] text-zinc-500">
                {coverageReport.missingStandards.length} missing std
              </p>
            </div>
          </div>

          {!coverageReport.isComplete && (
            <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-800/60 text-xs text-amber-200 space-y-1.5">
              <p className="font-semibold flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>
                  Incomplete Curriculum Items Detected ({coverageReport.incompleteUnits.length}{" "}
                  flagged unit(s))
                </span>
              </p>
              <ul className="list-disc pl-5 space-y-0.5 text-amber-100/90">
                {coverageReport.incompleteUnits.slice(0, 6).map((u) => (
                  <li key={u.unitId}>
                    <strong>{u.unitTitle}</strong>: {u.reasons.join("; ")}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {showGapDetails && (
            <div className="pt-3 border-t border-zinc-900 grid gap-4 md:grid-cols-2 text-xs">
              <div className="space-y-2">
                <h4 className="font-semibold text-white">
                  Missing Standards & Incomplete Content
                </h4>
                {coverageReport.missingStandards.length === 0 &&
                coverageReport.incompleteLessons.length === 0 &&
                coverageReport.subtopicsMissingLessons.length === 0 &&
                coverageReport.unpublishedLessons === 0 ? (
                  <p className="text-emerald-400">
                    All {GRADE7_STANDARDS.length} US Grade 7 standards, {coverageReport.totalSubtopics} subtopics, and all 15 lesson sections are complete and published.
                  </p>
                ) : (
                  <div className="space-y-1.5 text-amber-200">
                    {coverageReport.missingStandards.map((s) => (
                      <p key={s.code}>
                        • Missing Std [{s.code}]: {s.description}
                      </p>
                    ))}
                    {coverageReport.incompleteLessons.map((l) => (
                      <p key={l.id}>
                        • Incomplete Lesson "{l.title}": {l.missingFields.join(", ")}
                      </p>
                    ))}
                    {coverageReport.subtopicsMissingLessons.map((sub) => (
                      <p key={sub.subtopicId}>
                        • Subtopic missing published lesson: {sub.topicTitle} ›{" "}
                        {sub.subtopicTitle}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-white">
                  Completed Standards for {selectedSubject.name} (
                  {selectedSubjectReport.completedStandards.length})
                </h4>
                <div className="max-h-40 overflow-y-auto space-y-1 pr-1 text-zinc-300">
                  {selectedSubjectReport.completedStandards.map((std) => (
                    <p key={std.code}>
                      <span className="font-mono text-emerald-400">{std.code}</span> —{" "}
                      {std.description}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Direct Database Batch Persistence & Subject-by-Subject Sync Tracker */}
      <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
        <CardHeader className="border-b border-zinc-900 pb-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-cyan-400 shrink-0" />
                <CardTitle className="text-sm font-semibold text-white">
                  Database Persistence & Subject Batch Sync
                </CardTitle>
                <Badge
                  className={
                    batchSyncPlan.isDatabaseFullySynced
                      ? "bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-mono"
                      : "bg-cyan-950 text-cyan-300 border border-cyan-800 text-[10px] font-mono"
                  }
                >
                  {batchSyncPlan.completedSubjectsCount}/{batchSyncPlan.totalSubjects} Subjects in DB
                </Badge>
              </div>
              <CardDescription className="text-xs text-zinc-400">
                Commits complete topics and 15-section lessons to Firestore one subject batch at a time without duplicates or overwriting existing edits.
              </CardDescription>
            </div>

            <Button
              type="button"
              size="sm"
              disabled={batchSyncPlan.isDatabaseFullySynced || isSyncingBatches}
              onClick={handleSyncAllRemainingBatches}
              className="bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white text-xs gap-1.5 shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncingBatches ? "animate-spin" : ""}`} />
              <span>
                {batchSyncPlan.isDatabaseFullySynced
                  ? `All ${batchSyncPlan.totalSubjects} Subjects Synced`
                  : isSyncingBatches
                    ? "Syncing Batches..."
                    : `Sync ${batchSyncPlan.remainingSubjectsCount} Remaining Batch(es)`}
              </span>
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-4 space-y-3">
          {syncProgressNote && (
            <p className="text-xs font-mono text-cyan-300 bg-cyan-950/30 border border-cyan-800/50 rounded-lg px-3 py-2">
              {syncProgressNote}
            </p>
          )}
          <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {batchSyncPlan.subjectBatches.map((batch) => {
              const isCurrent = syncingSubjectId === batch.subjectId;
              return (
                <div
                  key={batch.subjectId}
                  className={`p-2.5 rounded-xl border text-xs flex flex-col justify-between gap-2 ${
                    batch.isFullyPersisted
                      ? "bg-emerald-950/20 border-emerald-800/60"
                      : "bg-zinc-900/60 border-zinc-800"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-semibold text-white truncate">{batch.subjectName}</span>
                      <span
                        className={`text-[10px] font-mono ${
                          batch.isFullyPersisted ? "text-emerald-400" : "text-amber-300"
                        }`}
                      >
                        {batch.isFullyPersisted ? "Synced" : "Pending"}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-400 tabular-nums mt-0.5">
                      {batch.persistedTopicsCount}/{batch.totalSeededTopics}T ·{" "}
                      {batch.persistedLessonsCount}/{batch.totalSeededLessons}L
                    </p>
                  </div>
                  {!batch.isFullyPersisted && (
                    <button
                      type="button"
                      disabled={isSyncingBatches}
                      onClick={() => handleSyncSingleSubjectBatch(batch.subjectId)}
                      className="w-full py-1 px-2 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-700 text-[11px] text-cyan-300 disabled:opacity-50"
                    >
                      {isCurrent ? "Saving..." : "Save Subject Batch"}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Subject Cards Selector (All 9 Existing Subjects) */}
      <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {SUBJECTS.map((subj) => {
          const rep = coverageReport.subjectReports.find((r) => r.subjectId === subj.id);
          const isSelected = subj.id === selectedSubject.id;
          const completedByMarie = lessons.filter(
            (l) =>
              l.subjectId === subj.id &&
              !l.isCustom &&
              progress.completedLessonIds.includes(l.id),
          ).length;

          return (
            <button
              key={subj.id}
              type="button"
              onClick={() => setSelectedSubjectId(subj.id)}
              className={`p-3 rounded-xl border text-left transition-all ${
                isSelected
                  ? "bg-zinc-900 border-emerald-500/70 shadow-md"
                  : "bg-zinc-950 border-zinc-800/90 hover:bg-zinc-900/60"
              }`}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="text-xs font-semibold text-white truncate">
                  {subj.shortName}
                </span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                    rep?.isComplete
                      ? "bg-emerald-950 text-emerald-400 border border-emerald-800/60"
                      : "bg-amber-950 text-amber-300 border border-amber-800/60"
                  }`}
                >
                  {rep?.coveragePercent ?? 0}%
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 mt-1 tabular-nums">
                {rep?.totalUnits}U · {rep?.totalTopics}T · {rep?.totalLessons}L
              </p>
              <p className="text-[10px] text-zinc-500 tabular-nums">
                Marie done: {completedByMarie}/{rep?.publishedLessons ?? 0}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Subject Curriculum Controls + Tree */}
      <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-xl">
        <CardHeader className="border-b border-zinc-900 pb-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-lg font-bold text-white">
                  {selectedSubject.name} — Grade 7 Hierarchy
                </CardTitle>
                <Badge
                  className={
                    selectedSubjectReport.isComplete
                      ? "bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-mono"
                      : "bg-amber-950 text-amber-300 border border-amber-800 text-[10px] font-mono"
                  }
                >
                  {selectedSubjectReport.isComplete
                    ? "Verified Complete"
                    : `${selectedSubjectReport.incompleteUnits.length} Unit(s) Incomplete`}
                </Badge>
              </div>
              <CardDescription className="text-xs text-zinc-400 tabular-nums">
                {selectedSubjectReport.totalUnits} units · {selectedSubjectReport.totalTopics}{" "}
                topics · {selectedSubjectReport.totalSubtopics} subtopics ·{" "}
                {selectedSubjectReport.totalLessons} lessons (
                {selectedSubjectReport.publishedLessons} published) ·{" "}
                {selectedSubjectReport.completedStandards.length}/
                {selectedSubjectReport.completedStandards.length +
                  selectedSubjectReport.missingStandards.length}{" "}
                standards
              </CardDescription>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-2.5" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter lessons or standards..."
                  className="pl-8 pr-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-zinc-400 hidden sm:inline">Assign target:</span>
                <select
                  aria-label="Student to assign lesson to"
                  value={assignStudentId}
                  onChange={(e) => setAssignStudentId(e.target.value)}
                  className="px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white text-xs"
                >
                  {(students.length > 0
                    ? students
                    : [
                        {
                          studentId: "marie",
                          name: progress.preferences.studentName || "Marie",
                          grade: "Grade 7",
                        },
                      ]
                  ).map((stu) => (
                    <option key={stu.studentId} value={stu.studentId}>
                      {stu.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-5 space-y-5">
          {selectedSubject.units.map((unit) => {
            const unitTopics = subjectTopics.filter((t) => t.unitId === unit.id);
            const unitLessons = subjectLessons.filter((l) => l.unitId === unit.id);
            const unitFlag = selectedSubjectReport.incompleteUnits.find(
              (u) => u.unitId === unit.id,
            );
            const isUnitCollapsed = Boolean(collapsedUnits[unit.id]);

            return (
              <div
                key={unit.id}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/30 overflow-hidden"
              >
                <div className="px-4 py-3.5 bg-zinc-900/60 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setCollapsedUnits((prev) => ({
                        ...prev,
                        [unit.id]: !prev[unit.id],
                      }))
                    }
                    className="flex items-center gap-2 text-left min-w-0"
                  >
                    {isUnitCollapsed ? (
                      <ChevronRight className="w-4 h-4 text-zinc-400 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-zinc-400 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-semibold text-white">
                          Unit {unit.order}: {unit.title}
                        </h3>
                        {unitFlag ? (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
                            Flagged: {unitFlag.reasons[0]}
                          </span>
                        ) : (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/70 text-emerald-400 border border-emerald-800/60">
                            Complete
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-0.5">
                        {unitTopics.length} topics · {unitLessons.length} lessons ·{" "}
                        {unit.description}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => handleOpenNewTopic(unit.id)}
                      className="h-7 px-2.5 text-[11px] bg-zinc-950 border-zinc-800 hover:bg-zinc-800 text-zinc-200"
                    >
                      + Topic
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => handleOpenNewLesson(unit.id)}
                      className="h-7 px-2.5 text-[11px] bg-emerald-700 hover:bg-emerald-600 text-white"
                    >
                      + Lesson
                    </Button>
                  </div>
                </div>

                {!isUnitCollapsed && (
                  <div className="p-4 space-y-4">
                    {unitTopics.map((topic) => (
                      <div
                        key={topic.id}
                        className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-3.5 space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-zinc-900">
                          <div>
                            <p className="text-xs font-semibold text-cyan-300">
                              Topic {topic.order}: {topic.title}
                            </p>
                            <p className="text-[11px] text-zinc-400">{topic.description}</p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              onClick={() => setEditingTopic({ ...topic, subtopics: [...topic.subtopics] })}
                              className="h-7 px-2.5 text-[11px] bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-200 gap-1"
                            >
                              <Edit3 className="w-3 h-3" />
                              <span>Edit Topic & Subtopics</span>
                            </Button>
                            {persistedTopicIdSet.has(topic.id) &&
                              (confirmDeleteTopicId === topic.id ? (
                                <Button
                                  type="button"
                                  size="sm"
                                  onClick={async () => {
                                    await onDeleteTopic(topic.id);
                                    setConfirmDeleteTopicId(null);
                                    onShowToast(`Removed stored topic "${topic.title}".`);
                                  }}
                                  className="h-7 px-2 text-[11px] bg-rose-700 hover:bg-rose-600 text-white"
                                >
                                  Confirm Delete
                                </Button>
                              ) : (
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="ghost"
                                  aria-label={`Delete stored topic ${topic.title}`}
                                  onClick={() => setConfirmDeleteTopicId(topic.id)}
                                  className="h-7 px-2 text-[11px] text-zinc-400 hover:text-rose-400 hover:bg-zinc-900"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              ))}
                          </div>
                        </div>

                        <div className="space-y-2.5">
                          {topic.subtopics.map((sub) => {
                            const subLessons = unitLessons.filter(
                              (l) =>
                                l.subtopicId === sub.id ||
                                (l.topicId === topic.id && l.subtopicTitle === sub.title),
                            );
                            return (
                              <div key={sub.id} className="space-y-2 pl-2.5 border-l-2 border-zinc-800">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                                    <span className="font-medium text-zinc-200">
                                      Subtopic {topic.order}.{sub.order}: {sub.title}
                                    </span>
                                    <span className="font-mono text-zinc-500">
                                      {sub.standardCodes.join(", ")}
                                    </span>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleOpenNewLesson(unit.id, topic, sub)
                                    }
                                    className="text-[11px] text-emerald-400 hover:underline"
                                  >
                                    + Add Lesson Here
                                  </button>
                                </div>

                                {subLessons.length === 0 ? (
                                  <p className="text-[11px] text-amber-400 italic">
                                    Missing lesson in this subtopic
                                  </p>
                                ) : (
                                  subLessons.map((lesson) => {
                                    const missingFields = getLessonMissingFields(lesson);
                                    const isDone = progress.completedLessonIds.includes(lesson.id);
                                    const isPublished = lesson.published !== false;

                                    return (
                                      <div
                                        key={lesson.id}
                                        className={`p-3 rounded-xl border flex flex-col lg:flex-row lg:items-center justify-between gap-3 ${
                                          isPublished
                                            ? "bg-zinc-900/50 border-zinc-800"
                                            : "bg-amber-950/20 border-amber-800/50"
                                        }`}
                                      >
                                        <div className="min-w-0 space-y-1">
                                          <div className="flex flex-wrap items-center gap-2 text-[11px]">
                                            <span className="font-mono text-zinc-500">
                                              #{lesson.sequenceOrder ?? "—"}
                                            </span>
                                            <span className="font-semibold text-white text-xs">
                                              {lesson.title}
                                            </span>
                                            {!isPublished && (
                                              <span className="px-1.5 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800 font-mono text-[10px]">
                                                UNPUBLISHED
                                              </span>
                                            )}
                                            {missingFields.length > 0 ? (
                                              <span className="px-1.5 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800 font-mono text-[10px]">
                                                Missing {missingFields.length} section(s)
                                              </span>
                                            ) : (
                                              <span className="px-1.5 py-0.5 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-800/50 font-mono text-[10px]">
                                                15/15 Sections
                                              </span>
                                            )}
                                            {isDone && (
                                              <span className="text-emerald-400 font-medium inline-flex items-center gap-1">
                                                <CheckCircle2 className="w-3 h-3" />
                                                Student Done
                                              </span>
                                            )}
                                          </div>
                                          <p className="text-[11px] text-zinc-400 line-clamp-1">
                                            {lesson.summary}
                                          </p>
                                          <p className="text-[10px] font-mono text-zinc-500">
                                            {lesson.progressionStage || "grade-level"} ·{" "}
                                            {lesson.difficulty} · {lesson.estimatedMinutes}m ·{" "}
                                            {(lesson.standards || []).join(", ")}
                                          </p>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                                          <Button
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            onClick={() =>
                                              setLessonDraft(createDraftFromLesson(lesson, false))
                                            }
                                            className="h-7 px-2.5 text-[11px] bg-zinc-950 border-zinc-800 hover:bg-zinc-800 text-zinc-200 gap-1"
                                          >
                                            <Edit3 className="w-3 h-3 text-cyan-400" />
                                            <span>Edit</span>
                                          </Button>

                                          <Button
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            onClick={() => handleTogglePublish(lesson)}
                                            className="h-7 px-2.5 text-[11px] bg-zinc-950 border-zinc-800 hover:bg-zinc-800 text-zinc-200 gap-1"
                                          >
                                            {isPublished ? (
                                              <>
                                                <EyeOff className="w-3 h-3 text-amber-400" />
                                                <span>Unpublish</span>
                                              </>
                                            ) : (
                                              <>
                                                <Eye className="w-3 h-3 text-emerald-400" />
                                                <span>Publish</span>
                                              </>
                                            )}
                                          </Button>

                                          <Button
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            onClick={() => handleAssignLessonToStudent(lesson)}
                                            className="h-7 px-2.5 text-[11px] bg-zinc-950 border-zinc-800 hover:bg-zinc-800 text-emerald-300 gap-1"
                                          >
                                            <CalendarPlus className="w-3 h-3" />
                                            <span>Assign</span>
                                          </Button>

                                          {persistedLessonIdSet.has(lesson.id) &&
                                            (confirmDeleteLessonId === lesson.id ? (
                                              <Button
                                                type="button"
                                                size="sm"
                                                onClick={async () => {
                                                  await onDeleteLesson(lesson.id);
                                                  setConfirmDeleteLessonId(null);
                                                  onShowToast(`Removed stored lesson "${lesson.title}".`);
                                                }}
                                                className="h-7 px-2 text-[11px] bg-rose-700 hover:bg-rose-600 text-white"
                                              >
                                                Confirm Delete
                                              </Button>
                                            ) : (
                                              <Button
                                                type="button"
                                                size="sm"
                                                variant="ghost"
                                                aria-label={`Delete stored lesson ${lesson.title}`}
                                                onClick={() => setConfirmDeleteLessonId(lesson.id)}
                                                className="h-7 px-2 text-[11px] text-zinc-400 hover:text-rose-400 hover:bg-zinc-900"
                                              >
                                                <Trash2 className="w-3 h-3" />
                                              </Button>
                                            ))}
                                        </div>
                                      </div>
                                    );
                                  })
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Student Completion & Assessment Monitoring for Selected Subject */}
      <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
        <CardHeader className="border-b border-zinc-900 pb-4">
          <CardTitle className="text-sm font-semibold text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-emerald-400" />
            <span>
              Student Completion & Assessment Monitoring — {selectedSubject.name}
            </span>
          </CardTitle>
          <CardDescription className="text-xs text-zinc-400">
            Track completed lessons, unit quiz scores, formal practice tests, and logged student work in {selectedSubject.name}.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-5 grid gap-5 md:grid-cols-3 text-xs">
          <div className="space-y-2">
            <p className="font-mono uppercase text-[10px] text-zinc-400">
              Lesson Completion ({studentSubjectLessonsDone.length} /{" "}
              {selectedSubjectReport.publishedLessons})
            </p>
            <Progress
              value={
                selectedSubjectReport.publishedLessons > 0
                  ? Math.round(
                      (studentSubjectLessonsDone.length /
                        selectedSubjectReport.publishedLessons) *
                        100,
                    )
                  : 0
              }
              className="h-2 bg-zinc-900"
            />
            <div className="max-h-28 overflow-y-auto space-y-1 pt-1">
              {studentSubjectLessonsDone.length === 0 ? (
                <p className="text-zinc-500">No lessons marked completed yet in this subject.</p>
              ) : (
                studentSubjectLessonsDone.map((l) => (
                  <p key={l.id} className="text-emerald-300 truncate">
                    ✓ {l.title}
                  </p>
                ))
              )}
            </div>
          </div>

          <div className="space-y-2">
            <p className="font-mono uppercase text-[10px] text-zinc-400">
              Unit Quiz & Test Results
            </p>
            {subjectUnitQuizScores.length === 0 && subjectTests.length === 0 ? (
              <p className="text-zinc-500">No unit quizzes or tests recorded yet.</p>
            ) : (
              <div className="space-y-1.5">
                {subjectUnitQuizScores.map((q) => (
                  <div
                    key={q.unit.id}
                    className="flex items-center justify-between p-2 rounded-lg bg-zinc-900/70 border border-zinc-800"
                  >
                    <span className="truncate text-zinc-200">{q.unit.title}</span>
                    <span className="font-mono text-emerald-400 shrink-0">{q.score}%</span>
                  </div>
                ))}
                {subjectTests.slice(0, 3).map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between p-2 rounded-lg bg-zinc-900/70 border border-zinc-800"
                  >
                    <span className="truncate text-zinc-300">
                      Test ({t.difficulty})
                    </span>
                    <span className="font-mono text-cyan-400 shrink-0">
                      {t.correctCount}/{t.questionCount}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <p className="font-mono uppercase text-[10px] text-zinc-400">
              Recent Verified Activity Logs ({subjectAuditLogs.length})
            </p>
            {subjectAuditLogs.length === 0 ? (
              <p className="text-zinc-500">No verified logs recorded for this subject yet.</p>
            ) : (
              <div className="space-y-1.5 max-h-32 overflow-y-auto">
                {subjectAuditLogs.slice(0, 5).map((log) => (
                  <div
                    key={log.id}
                    className="p-2 rounded-lg bg-zinc-900/70 border border-zinc-800"
                  >
                    <p className="font-medium text-white truncate">{log.title}</p>
                    <p className="text-[10px] text-zinc-400 truncate">
                      {log.verificationBadge || log.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Topic & Subtopics Modal */}
      {editingTopic && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Edit curriculum topic and subtopics"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-2xl rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <h3 className="text-sm font-semibold text-white">
                  Topic & Subtopic Editor ({selectedSubject.name})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingTopic(null)}
                className="text-zinc-400 hover:text-white p-1"
                aria-label="Close topic editor"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveTopicModal} className="p-6 space-y-4 overflow-y-auto">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-xs text-zinc-300">Unit</label>
                  <select
                    value={editingTopic.unitId}
                    onChange={(e) =>
                      setEditingTopic({ ...editingTopic, unitId: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs"
                  >
                    {selectedSubject.units.map((u) => (
                      <option key={u.id} value={u.id}>
                        Unit {u.order}: {u.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-zinc-300">Topic Order</label>
                  <input
                    type="number"
                    min={1}
                    value={editingTopic.order}
                    onChange={(e) =>
                      setEditingTopic({
                        ...editingTopic,
                        order: Math.max(1, Number(e.target.value) || 1),
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs tabular-nums"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-300">Topic Title</label>
                <input
                  type="text"
                  required
                  value={editingTopic.title}
                  onChange={(e) =>
                    setEditingTopic({ ...editingTopic, title: e.target.value })
                  }
                  placeholder="e.g. Proportional Relationships & Percents"
                  className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-300">Topic Description</label>
                <textarea
                  rows={2}
                  value={editingTopic.description}
                  onChange={(e) =>
                    setEditingTopic({ ...editingTopic, description: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs"
                />
              </div>

              <div className="space-y-2 pt-2 border-t border-zinc-900">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">
                    Subtopics ({editingTopic.subtopics.length})
                  </span>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setEditingTopic({
                        ...editingTopic,
                        subtopics: [
                          ...editingTopic.subtopics,
                          {
                            id: `sub-${editingTopic.id}-${Date.now().toString(36)}`,
                            title: "",
                            order: editingTopic.subtopics.length + 1,
                            standardCodes: [],
                          },
                        ],
                      })
                    }
                    className="h-7 px-2.5 text-[11px] bg-zinc-900 border-zinc-800 text-zinc-200"
                  >
                    + Add Subtopic
                  </Button>
                </div>

                {editingTopic.subtopics.map((sub, idx) => (
                  <div
                    key={sub.id || idx}
                    className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 grid gap-2 sm:grid-cols-12 items-center"
                  >
                    <input
                      type="text"
                      value={sub.title}
                      placeholder="Subtopic title"
                      onChange={(e) =>
                        setEditingTopic({
                          ...editingTopic,
                          subtopics: editingTopic.subtopics.map((s, i) =>
                            i === idx ? { ...s, title: e.target.value } : s,
                          ),
                        })
                      }
                      className="sm:col-span-6 px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-white text-xs"
                    />
                    <input
                      type="text"
                      value={sub.standardCodes.join(", ")}
                      placeholder="Standards (e.g. CCSS.7.RP.A.1)"
                      onChange={(e) =>
                        setEditingTopic({
                          ...editingTopic,
                          subtopics: editingTopic.subtopics.map((s, i) =>
                            i === idx
                              ? {
                                  ...s,
                                  standardCodes: e.target.value
                                    .split(",")
                                    .map((c) => c.trim())
                                    .filter(Boolean),
                                }
                              : s,
                          ),
                        })
                      }
                      className="sm:col-span-5 px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-white text-xs font-mono"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEditingTopic({
                          ...editingTopic,
                          subtopics: editingTopic.subtopics.filter((_, i) => i !== idx),
                        })
                      }
                      className="sm:col-span-1 text-zinc-500 hover:text-rose-400 p-1 justify-self-end"
                      aria-label="Remove subtopic"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-zinc-900">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setEditingTopic(null)}
                  className="text-zinc-400 hover:text-white text-xs"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSavingTopic}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{isSavingTopic ? "Saving..." : "Save Topic"}</span>
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 15-Section Full Lesson Editor Modal */}
      {lessonDraft && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Edit Grade 7 lesson content"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-4xl rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
            <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 text-emerald-400" />
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {lessonDraft.isNew ? "Add Grade 7 Lesson" : `Edit Lesson: ${lessonDraft.title}`}
                  </h3>
                  <p className="text-[11px] text-zinc-400">
                    {draftPreviewMissing.length === 0 ? (
                      <span className="text-emerald-400">
                        All 15 required educational sections fulfilled
                      </span>
                    ) : (
                      <span className="text-amber-400">
                        Missing {draftPreviewMissing.length} section(s):{" "}
                        {draftPreviewMissing.slice(0, 3).join(", ")}
                      </span>
                    )}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLessonDraft(null)}
                className="text-zinc-400 hover:text-white p-1"
                aria-label="Close lesson editor"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveLessonModal} className="p-6 space-y-4 overflow-y-auto text-xs">
              {/* Row 1: Hierarchy & Metadata */}
              <div className="grid gap-3 sm:grid-cols-4">
                <div className="space-y-1">
                  <label className="text-zinc-300">Unit</label>
                  <select
                    value={lessonDraft.unitId}
                    onChange={(e) => {
                      const nextUnit = e.target.value;
                      const firstTopic = subjectTopics.find((t) => t.unitId === nextUnit);
                      setLessonDraft({
                        ...lessonDraft,
                        unitId: nextUnit,
                        topicId: firstTopic?.id || "",
                        subtopicId: firstTopic?.subtopics[0]?.id || "",
                      });
                    }}
                    className="w-full px-2.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  >
                    {selectedSubject.units.map((u) => (
                      <option key={u.id} value={u.id}>
                        Unit {u.order}: {u.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-300">Topic</label>
                  <select
                    value={lessonDraft.topicId}
                    onChange={(e) => {
                      const t = subjectTopics.find((item) => item.id === e.target.value);
                      setLessonDraft({
                        ...lessonDraft,
                        topicId: e.target.value,
                        subtopicId: t?.subtopics[0]?.id || "",
                      });
                    }}
                    className="w-full px-2.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  >
                    <option value="">Select topic</option>
                    {subjectTopics
                      .filter((t) => t.unitId === lessonDraft.unitId)
                      .map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.title}
                        </option>
                      ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-300">Subtopic</label>
                  <select
                    value={lessonDraft.subtopicId}
                    onChange={(e) =>
                      setLessonDraft({ ...lessonDraft, subtopicId: e.target.value })
                    }
                    className="w-full px-2.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  >
                    <option value="">Select subtopic</option>
                    {(subjectTopics.find((t) => t.id === lessonDraft.topicId)?.subtopics || []).map(
                      (s) => (
                        <option key={s.id} value={s.id}>
                          {s.title}
                        </option>
                      ),
                    )}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-300">Progression Stage</label>
                  <select
                    value={lessonDraft.progressionStage}
                    onChange={(e) =>
                      setLessonDraft({
                        ...lessonDraft,
                        progressionStage: e.target.value as ProgressionStage,
                      })
                    }
                    className="w-full px-2.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                    <option value="revision">Revision & Exam Prep</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-4">
                <div className="space-y-1">
                  <label className="text-zinc-300">Difficulty</label>
                  <select
                    value={lessonDraft.difficulty}
                    onChange={(e) =>
                      setLessonDraft({
                        ...lessonDraft,
                        difficulty: e.target.value as Difficulty,
                      })
                    }
                    className="w-full px-2.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  >
                    <option value="foundational">Foundational</option>
                    <option value="grade-level">Grade-Level</option>
                    <option value="challenge">Challenge</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-zinc-300">Sequence #</label>
                  <input
                    type="number"
                    min={1}
                    value={lessonDraft.sequenceOrder}
                    onChange={(e) =>
                      setLessonDraft({
                        ...lessonDraft,
                        sequenceOrder: Number(e.target.value) || 1,
                      })
                    }
                    className="w-full px-2.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white tabular-nums"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-zinc-300">Est. Minutes</label>
                  <input
                    type="number"
                    min={5}
                    max={90}
                    value={lessonDraft.estimatedMinutes}
                    onChange={(e) =>
                      setLessonDraft({
                        ...lessonDraft,
                        estimatedMinutes: Number(e.target.value) || 20,
                      })
                    }
                    className="w-full px-2.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white tabular-nums"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-zinc-300">US Standards (comma-separated)</label>
                  <input
                    type="text"
                    value={lessonDraft.standardsText}
                    onChange={(e) =>
                      setLessonDraft({ ...lessonDraft, standardsText: e.target.value })
                    }
                    className="w-full px-2.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white font-mono"
                  />
                </div>
              </div>

              {/* 1 & 2: Title + Overview */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-zinc-300">1. Lesson Title</label>
                  <input
                    type="text"
                    required
                    value={lessonDraft.title}
                    onChange={(e) =>
                      setLessonDraft({ ...lessonDraft, title: e.target.value })
                    }
                    className="w-full px-2.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  />
                </div>
                <div className="flex items-end pb-2">
                  <label className="inline-flex items-center gap-2 text-zinc-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={lessonDraft.published}
                      onChange={(e) =>
                        setLessonDraft({ ...lessonDraft, published: e.target.checked })
                      }
                      className="accent-emerald-500"
                    />
                    <span>Published to student portal</span>
                  </label>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-zinc-300">2. Lesson Overview</label>
                <textarea
                  rows={2}
                  required
                  value={lessonDraft.summary}
                  onChange={(e) =>
                    setLessonDraft({ ...lessonDraft, summary: e.target.value })
                  }
                  className="w-full px-2.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                />
              </div>

              {/* 3 & 4: Objectives + Prerequisites */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-zinc-300">3. Learning Objectives (1 per line)</label>
                  <textarea
                    rows={3}
                    value={lessonDraft.learningObjectivesText}
                    onChange={(e) =>
                      setLessonDraft({
                        ...lessonDraft,
                        learningObjectivesText: e.target.value,
                      })
                    }
                    className="w-full px-2.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-zinc-300">4. Prerequisite Knowledge (1 per line)</label>
                  <textarea
                    rows={3}
                    value={lessonDraft.prerequisiteKnowledgeText}
                    onChange={(e) =>
                      setLessonDraft({
                        ...lessonDraft,
                        prerequisiteKnowledgeText: e.target.value,
                      })
                    }
                    className="w-full px-2.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  />
                </div>
              </div>

              {/* 5 & 6: Explanations + Definitions */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-zinc-300">
                    5. Detailed Explanation (Heading + Paragraphs)
                  </label>
                  <input
                    type="text"
                    value={lessonDraft.sectionHeading}
                    onChange={(e) =>
                      setLessonDraft({ ...lessonDraft, sectionHeading: e.target.value })
                    }
                    placeholder="Section heading"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white mb-1"
                  />
                  <textarea
                    rows={4}
                    value={lessonDraft.sectionParagraphsText}
                    onChange={(e) =>
                      setLessonDraft({
                        ...lessonDraft,
                        sectionParagraphsText: e.target.value,
                      })
                    }
                    className="w-full px-2.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-zinc-300">
                    6. Key Definitions (`Term :: Definition`, 1 per line)
                  </label>
                  <textarea
                    rows={5}
                    value={lessonDraft.vocabularyJsonText}
                    onChange={(e) =>
                      setLessonDraft({
                        ...lessonDraft,
                        vocabularyJsonText: e.target.value,
                      })
                    }
                    className="w-full px-2.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white font-mono"
                  />
                </div>
              </div>

              {/* 7: Worked Example + 8 & 9 */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-zinc-300">7. Step-by-Step Worked Example</label>
                  <input
                    type="text"
                    placeholder="Example problem"
                    value={lessonDraft.workedExampleProblem}
                    onChange={(e) =>
                      setLessonDraft({
                        ...lessonDraft,
                        workedExampleProblem: e.target.value,
                      })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white mb-1"
                  />
                  <textarea
                    rows={3}
                    placeholder="Steps (1 per line)"
                    value={lessonDraft.workedExampleStepsText}
                    onChange={(e) =>
                      setLessonDraft({
                        ...lessonDraft,
                        workedExampleStepsText: e.target.value,
                      })
                    }
                    className="w-full px-2.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white mb-1"
                  />
                  <input
                    type="text"
                    placeholder="Final answer"
                    value={lessonDraft.workedExampleAnswer}
                    onChange={(e) =>
                      setLessonDraft({
                        ...lessonDraft,
                        workedExampleAnswer: e.target.value,
                      })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  />
                </div>

                <div className="space-y-2">
                  <div className="space-y-1">
                    <label className="text-zinc-300">8. Real-World Applications (1 per line)</label>
                    <textarea
                      rows={2}
                      value={lessonDraft.realWorldText}
                      onChange={(e) =>
                        setLessonDraft({ ...lessonDraft, realWorldText: e.target.value })
                      }
                      className="w-full px-2.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-zinc-300">9. Common Mistake & Correction</label>
                    <input
                      type="text"
                      placeholder="Common mistake"
                      value={lessonDraft.commonMistakeText}
                      onChange={(e) =>
                        setLessonDraft({
                          ...lessonDraft,
                          commonMistakeText: e.target.value,
                        })
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white mb-1"
                    />
                    <input
                      type="text"
                      placeholder="Correction"
                      value={lessonDraft.commonCorrectionText}
                      onChange={(e) =>
                        setLessonDraft({
                          ...lessonDraft,
                          commonCorrectionText: e.target.value,
                        })
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                    />
                  </div>
                </div>
              </div>

              {/* 10 & 11: Guided + Independent Practice */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-zinc-300">10. Guided Practice (Prompt / Hint / Solution)</label>
                  <input
                    type="text"
                    placeholder="Guided prompt"
                    value={lessonDraft.guidedPrompt}
                    onChange={(e) =>
                      setLessonDraft({ ...lessonDraft, guidedPrompt: e.target.value })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  />
                  <input
                    type="text"
                    placeholder="Hint"
                    value={lessonDraft.guidedHint}
                    onChange={(e) =>
                      setLessonDraft({ ...lessonDraft, guidedHint: e.target.value })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  />
                  <input
                    type="text"
                    placeholder="Solution"
                    value={lessonDraft.guidedSolution}
                    onChange={(e) =>
                      setLessonDraft({ ...lessonDraft, guidedSolution: e.target.value })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-zinc-300">11. Independent Practice & 12. Critical Thinking</label>
                  <input
                    type="text"
                    placeholder="Independent practice prompt"
                    value={lessonDraft.independentPrompt}
                    onChange={(e) =>
                      setLessonDraft({
                        ...lessonDraft,
                        independentPrompt: e.target.value,
                      })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  />
                  <input
                    type="text"
                    placeholder="Independent answer key"
                    value={lessonDraft.independentAnswerKey}
                    onChange={(e) =>
                      setLessonDraft({
                        ...lessonDraft,
                        independentAnswerKey: e.target.value,
                      })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  />
                  <input
                    type="text"
                    placeholder="12. Critical-thinking question(s)"
                    value={lessonDraft.criticalThinkingText}
                    onChange={(e) =>
                      setLessonDraft({
                        ...lessonDraft,
                        criticalThinkingText: e.target.value,
                      })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  />
                </div>
              </div>

              {/* 13 & 14 & 15 */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-zinc-300">13. Homework Assignment</label>
                  <input
                    type="text"
                    placeholder="Homework title"
                    value={lessonDraft.homeworkTitle}
                    onChange={(e) =>
                      setLessonDraft({ ...lessonDraft, homeworkTitle: e.target.value })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  />
                  <textarea
                    rows={2}
                    placeholder="Instructions"
                    value={lessonDraft.homeworkInstructions}
                    onChange={(e) =>
                      setLessonDraft({
                        ...lessonDraft,
                        homeworkInstructions: e.target.value,
                      })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  />
                  <input
                    type="text"
                    placeholder="Deliverables (1 per line)"
                    value={lessonDraft.homeworkDeliverablesText}
                    onChange={(e) =>
                      setLessonDraft({
                        ...lessonDraft,
                        homeworkDeliverablesText: e.target.value,
                      })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-300">14. Assessment Question & 15. Summary</label>
                  <input
                    type="text"
                    placeholder="Assessment question"
                    value={lessonDraft.reviewQuestion}
                    onChange={(e) =>
                      setLessonDraft({ ...lessonDraft, reviewQuestion: e.target.value })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  />
                  <textarea
                    rows={2}
                    placeholder="Options (1 per line)"
                    value={lessonDraft.reviewOptionsText}
                    onChange={(e) =>
                      setLessonDraft({
                        ...lessonDraft,
                        reviewOptionsText: e.target.value,
                      })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  />
                  <input
                    type="text"
                    placeholder="Assessment explanation"
                    value={lessonDraft.reviewExplanation}
                    onChange={(e) =>
                      setLessonDraft({
                        ...lessonDraft,
                        reviewExplanation: e.target.value,
                      })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-zinc-300">15. Lesson Summary</label>
                <textarea
                  rows={2}
                  value={lessonDraft.lessonSummary}
                  onChange={(e) =>
                    setLessonDraft({ ...lessonDraft, lessonSummary: e.target.value })
                  }
                  className="w-full px-2.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-zinc-900">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setLessonDraft(null)}
                  className="text-zinc-400 hover:text-white text-xs"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSavingLesson}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{isSavingLesson ? "Saving Lesson..." : "Save Grade 7 Lesson"}</span>
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
