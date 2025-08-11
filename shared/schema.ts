import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  integer,
  decimal,
  boolean,
  pgEnum,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User roles enum
export const userRoleEnum = pgEnum('user_role', ['administrator', 'teacher', 'secretary', 'representative', 'auditor']);

// User storage table for Replit Auth with roles
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  role: userRoleEnum("role").notNull().default('representative'),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// School levels enum
export const schoolLevelEnum = pgEnum('school_level', ['maternal_a', 'maternal_b', 'preschool_i', 'preschool_ii', 'preschool_iii']);

// Students table
export const students = pgTable("students", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: varchar("first_name").notNull(),
  lastName: varchar("last_name").notNull(),
  birthDate: timestamp("birth_date").notNull(),
  gender: varchar("gender").notNull(),
  level: schoolLevelEnum("level").notNull(),
  section: varchar("section"),
  address: text("address"),
  healthInfo: text("health_info"),
  allergies: text("allergies"),
  emergencyContact: text("emergency_contact"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Representatives table (parents/guardians)
export const representatives = pgTable("representatives", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  phone: varchar("phone"),
  address: text("address"),
  occupation: varchar("occupation"),
  relationship: varchar("relationship").notNull(), // madre, padre, tutor, etc.
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Student-Representative relationship (many-to-many)
export const studentRepresentatives = pgTable("student_representatives", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: varchar("student_id").references(() => students.id).notNull(),
  representativeId: varchar("representative_id").references(() => representatives.id).notNull(),
  isPrimary: boolean("is_primary").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Teachers table
export const teachers = pgTable("teachers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  specialization: text("specialization"),
  phone: varchar("phone"),
  address: text("address"),
  hireDate: timestamp("hire_date").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Teacher-Level assignments
export const teacherAssignments = pgTable("teacher_assignments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  teacherId: varchar("teacher_id").references(() => teachers.id).notNull(),
  level: schoolLevelEnum("level").notNull(),
  section: varchar("section"),
  academicYear: varchar("academic_year").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Development areas for evaluations
export const developmentAreas = pgTable("development_areas", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  description: text("description"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Evaluation periods
export const evaluationPeriods = pgTable("evaluation_periods", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  academicYear: varchar("academic_year").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Qualitative evaluation levels
export const evaluationLevelEnum = pgEnum('evaluation_level', ['excellent', 'satisfactory', 'needs_improvement', 'requires_support']);

// Student evaluations
export const evaluations = pgTable("evaluations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: varchar("student_id").references(() => students.id).notNull(),
  teacherId: varchar("teacher_id").references(() => teachers.id).notNull(),
  areaId: varchar("area_id").references(() => developmentAreas.id).notNull(),
  periodId: varchar("period_id").references(() => evaluationPeriods.id).notNull(),
  level: evaluationLevelEnum("level").notNull(),
  observations: text("observations"),
  recommendations: text("recommendations"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Academic reports/transcripts
export const academicReports = pgTable("academic_reports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: varchar("student_id").references(() => students.id).notNull(),
  periodId: varchar("period_id").references(() => evaluationPeriods.id).notNull(),
  generalObservations: text("general_observations"),
  achievements: text("achievements"),
  areasToImprove: text("areas_to_improve"),
  teacherComments: text("teacher_comments"),
  generatedAt: timestamp("generated_at").defaultNow(),
  generatedBy: varchar("generated_by").references(() => users.id).notNull(),
});

// Messages/Communications
export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  senderId: varchar("sender_id").references(() => users.id).notNull(),
  recipientId: varchar("recipient_id").references(() => users.id).notNull(),
  subject: varchar("subject").notNull(),
  content: text("content").notNull(),
  isRead: boolean("is_read").notNull().default(false),
  priority: varchar("priority").notNull().default('normal'), // low, normal, high, urgent
  relatedStudentId: varchar("related_student_id").references(() => students.id),
  createdAt: timestamp("created_at").defaultNow(),
  readAt: timestamp("read_at"),
});

// Enrollments/Inscriptions
export const enrollments = pgTable("enrollments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: varchar("student_id").references(() => students.id).notNull(),
  academicYear: varchar("academic_year").notNull(),
  level: schoolLevelEnum("level").notNull(),
  section: varchar("section"),
  enrollmentDate: timestamp("enrollment_date").defaultNow(),
  status: varchar("status").notNull().default('active'), // active, inactive, transferred
  monthlyFee: decimal("monthly_fee", { precision: 10, scale: 2 }),
  notes: text("notes"),
});

// Payments
export const payments = pgTable("payments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  enrollmentId: varchar("enrollment_id").references(() => enrollments.id).notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  paymentDate: timestamp("payment_date").notNull(),
  paymentMethod: varchar("payment_method").notNull(),
  reference: varchar("reference"),
  month: varchar("month").notNull(),
  year: integer("year").notNull(),
  status: varchar("status").notNull().default('paid'), // paid, pending, overdue
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Activity logs for auditing
export const activityLogs = pgTable("activity_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  action: varchar("action").notNull(),
  resource: varchar("resource").notNull(),
  resourceId: varchar("resource_id"),
  details: jsonb("details"),
  ipAddress: varchar("ip_address"),
  userAgent: text("user_agent"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ one, many }) => ({
  representative: one(representatives),
  teacher: one(teachers),
  sentMessages: many(messages, { relationName: "sender" }),
  receivedMessages: many(messages, { relationName: "recipient" }),
  activityLogs: many(activityLogs),
}));

export const studentsRelations = relations(students, ({ many }) => ({
  representatives: many(studentRepresentatives),
  evaluations: many(evaluations),
  reports: many(academicReports),
  enrollments: many(enrollments),
  relatedMessages: many(messages),
}));

export const representativesRelations = relations(representatives, ({ one, many }) => ({
  user: one(users, {
    fields: [representatives.userId],
    references: [users.id],
  }),
  students: many(studentRepresentatives),
}));

export const teachersRelations = relations(teachers, ({ one, many }) => ({
  user: one(users, {
    fields: [teachers.userId],
    references: [users.id],
  }),
  assignments: many(teacherAssignments),
  evaluations: many(evaluations),
}));

export const evaluationsRelations = relations(evaluations, ({ one }) => ({
  student: one(students, {
    fields: [evaluations.studentId],
    references: [students.id],
  }),
  teacher: one(teachers, {
    fields: [evaluations.teacherId],
    references: [teachers.id],
  }),
  area: one(developmentAreas, {
    fields: [evaluations.areaId],
    references: [developmentAreas.id],
  }),
  period: one(evaluationPeriods, {
    fields: [evaluations.periodId],
    references: [evaluationPeriods.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertStudentSchema = createInsertSchema(students).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertRepresentativeSchema = createInsertSchema(representatives).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTeacherSchema = createInsertSchema(teachers).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertEvaluationSchema = createInsertSchema(evaluations).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertMessageSchema = createInsertSchema(messages).omit({
  id: true,
  createdAt: true,
  readAt: true,
});

export const insertEnrollmentSchema = createInsertSchema(enrollments).omit({
  id: true,
  enrollmentDate: true,
});

export const insertPaymentSchema = createInsertSchema(payments).omit({
  id: true,
  createdAt: true,
});

// Types
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Student = typeof students.$inferSelect;
export type InsertStudent = z.infer<typeof insertStudentSchema>;

export type Representative = typeof representatives.$inferSelect;
export type InsertRepresentative = z.infer<typeof insertRepresentativeSchema>;

export type Teacher = typeof teachers.$inferSelect;
export type InsertTeacher = z.infer<typeof insertTeacherSchema>;

export type Evaluation = typeof evaluations.$inferSelect;
export type InsertEvaluation = z.infer<typeof insertEvaluationSchema>;

export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;

export type Enrollment = typeof enrollments.$inferSelect;
export type InsertEnrollment = z.infer<typeof insertEnrollmentSchema>;

export type Payment = typeof payments.$inferSelect;
export type InsertPayment = z.infer<typeof insertPaymentSchema>;

export type DevelopmentArea = typeof developmentAreas.$inferSelect;
export type EvaluationPeriod = typeof evaluationPeriods.$inferSelect;
export type AcademicReport = typeof academicReports.$inferSelect;
