import {
  users,
  students,
  representatives,
  teachers,
  evaluations,
  messages,
  enrollments,
  payments,
  developmentAreas,
  evaluationPeriods,
  academicReports,
  teacherAssignments,
  studentRepresentatives,
  activityLogs,
  type User,
  type UpsertUser,
  type Student,
  type InsertStudent,
  type Representative,
  type InsertRepresentative,
  type Teacher,
  type InsertTeacher,
  type Evaluation,
  type InsertEvaluation,
  type Message,
  type InsertMessage,
  type Enrollment,
  type InsertEnrollment,
  type Payment,
  type InsertPayment,
  type DevelopmentArea,
  type EvaluationPeriod,
  type AcademicReport,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, asc, like, sql, count } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Student operations
  getStudents(limit?: number, offset?: number): Promise<Student[]>;
  getStudentById(id: string): Promise<Student | undefined>;
  createStudent(student: InsertStudent): Promise<Student>;
  updateStudent(id: string, updates: Partial<InsertStudent>): Promise<Student>;
  deleteStudent(id: string): Promise<void>;
  getStudentsByLevel(level: string): Promise<Student[]>;
  
  // Representative operations
  getRepresentatives(): Promise<Representative[]>;
  getRepresentativeById(id: string): Promise<Representative | undefined>;
  getRepresentativeByUserId(userId: string): Promise<Representative | undefined>;
  createRepresentative(representative: InsertRepresentative): Promise<Representative>;
  updateRepresentative(id: string, updates: Partial<InsertRepresentative>): Promise<Representative>;
  
  // Teacher operations
  getTeachers(): Promise<Teacher[]>;
  getTeacherById(id: string): Promise<Teacher | undefined>;
  getTeacherByUserId(userId: string): Promise<Teacher | undefined>;
  createTeacher(teacher: InsertTeacher): Promise<Teacher>;
  updateTeacher(id: string, updates: Partial<InsertTeacher>): Promise<Teacher>;
  
  // Evaluation operations
  getEvaluations(studentId?: string, periodId?: string): Promise<Evaluation[]>;
  createEvaluation(evaluation: InsertEvaluation): Promise<Evaluation>;
  updateEvaluation(id: string, updates: Partial<InsertEvaluation>): Promise<Evaluation>;
  getEvaluationsByStudent(studentId: string): Promise<Evaluation[]>;
  
  // Message operations
  getMessages(userId: string): Promise<Message[]>;
  getMessageById(id: string): Promise<Message | undefined>;
  createMessage(message: InsertMessage): Promise<Message>;
  markMessageAsRead(id: string): Promise<void>;
  getUnreadMessagesCount(userId: string): Promise<number>;
  
  // Development areas
  getDevelopmentAreas(): Promise<DevelopmentArea[]>;
  createDevelopmentArea(name: string, description?: string): Promise<DevelopmentArea>;
  
  // Evaluation periods
  getEvaluationPeriods(): Promise<EvaluationPeriod[]>;
  getCurrentEvaluationPeriod(): Promise<EvaluationPeriod | undefined>;
  
  // Enrollment operations
  getEnrollments(academicYear?: string): Promise<Enrollment[]>;
  createEnrollment(enrollment: InsertEnrollment): Promise<Enrollment>;
  
  // Payment operations
  getPayments(enrollmentId?: string): Promise<Payment[]>;
  createPayment(payment: InsertPayment): Promise<Payment>;
  
  // Dashboard statistics
  getDashboardStats(): Promise<{
    totalStudents: number;
    activeTeachers: number;
    pendingMessages: number;
    todayEvaluations: number;
  }>;
  
  // Activity logging
  logActivity(userId: string, action: string, resource: string, resourceId?: string, details?: any): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations (mandatory for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Student operations
  async getStudents(limit = 50, offset = 0): Promise<Student[]> {
    return await db
      .select()
      .from(students)
      .where(eq(students.isActive, true))
      .orderBy(asc(students.firstName), asc(students.lastName))
      .limit(limit)
      .offset(offset);
  }

  async getStudentById(id: string): Promise<Student | undefined> {
    const [student] = await db
      .select()
      .from(students)
      .where(and(eq(students.id, id), eq(students.isActive, true)));
    return student;
  }

  async createStudent(student: InsertStudent): Promise<Student> {
    const [newStudent] = await db
      .insert(students)
      .values(student)
      .returning();
    return newStudent;
  }

  async updateStudent(id: string, updates: Partial<InsertStudent>): Promise<Student> {
    const [updatedStudent] = await db
      .update(students)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(students.id, id))
      .returning();
    return updatedStudent;
  }

  async deleteStudent(id: string): Promise<void> {
    await db
      .update(students)
      .set({ isActive: false, updatedAt: new Date() })
      .where(eq(students.id, id));
  }

  async getStudentsByLevel(level: string): Promise<Student[]> {
    return await db
      .select()
      .from(students)
      .where(and(eq(students.level, level as any), eq(students.isActive, true)))
      .orderBy(asc(students.firstName), asc(students.lastName));
  }

  // Representative operations
  async getRepresentatives(): Promise<Representative[]> {
    return await db
      .select()
      .from(representatives)
      .orderBy(asc(representatives.userId));
  }

  async getRepresentativeById(id: string): Promise<Representative | undefined> {
    const [representative] = await db
      .select()
      .from(representatives)
      .where(eq(representatives.id, id));
    return representative;
  }

  async getRepresentativeByUserId(userId: string): Promise<Representative | undefined> {
    const [representative] = await db
      .select()
      .from(representatives)
      .where(eq(representatives.userId, userId));
    return representative;
  }

  async createRepresentative(representative: InsertRepresentative): Promise<Representative> {
    const [newRepresentative] = await db
      .insert(representatives)
      .values(representative)
      .returning();
    return newRepresentative;
  }

  async updateRepresentative(id: string, updates: Partial<InsertRepresentative>): Promise<Representative> {
    const [updatedRepresentative] = await db
      .update(representatives)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(representatives.id, id))
      .returning();
    return updatedRepresentative;
  }

  // Teacher operations
  async getTeachers(): Promise<Teacher[]> {
    return await db
      .select()
      .from(teachers)
      .where(eq(teachers.isActive, true))
      .orderBy(asc(teachers.userId));
  }

  async getTeacherById(id: string): Promise<Teacher | undefined> {
    const [teacher] = await db
      .select()
      .from(teachers)
      .where(and(eq(teachers.id, id), eq(teachers.isActive, true)));
    return teacher;
  }

  async getTeacherByUserId(userId: string): Promise<Teacher | undefined> {
    const [teacher] = await db
      .select()
      .from(teachers)
      .where(and(eq(teachers.userId, userId), eq(teachers.isActive, true)));
    return teacher;
  }

  async createTeacher(teacher: InsertTeacher): Promise<Teacher> {
    const [newTeacher] = await db
      .insert(teachers)
      .values(teacher)
      .returning();
    return newTeacher;
  }

  async updateTeacher(id: string, updates: Partial<InsertTeacher>): Promise<Teacher> {
    const [updatedTeacher] = await db
      .update(teachers)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(teachers.id, id))
      .returning();
    return updatedTeacher;
  }

  // Evaluation operations
  async getEvaluations(studentId?: string, periodId?: string): Promise<Evaluation[]> {
    let query = db.select().from(evaluations);
    
    if (studentId && periodId) {
      query = query.where(and(eq(evaluations.studentId, studentId), eq(evaluations.periodId, periodId)));
    } else if (studentId) {
      query = query.where(eq(evaluations.studentId, studentId));
    } else if (periodId) {
      query = query.where(eq(evaluations.periodId, periodId));
    }
    
    return await query.orderBy(desc(evaluations.createdAt));
  }

  async createEvaluation(evaluation: InsertEvaluation): Promise<Evaluation> {
    const [newEvaluation] = await db
      .insert(evaluations)
      .values(evaluation)
      .returning();
    return newEvaluation;
  }

  async updateEvaluation(id: string, updates: Partial<InsertEvaluation>): Promise<Evaluation> {
    const [updatedEvaluation] = await db
      .update(evaluations)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(evaluations.id, id))
      .returning();
    return updatedEvaluation;
  }

  async getEvaluationsByStudent(studentId: string): Promise<Evaluation[]> {
    return await db
      .select()
      .from(evaluations)
      .where(eq(evaluations.studentId, studentId))
      .orderBy(desc(evaluations.createdAt));
  }

  // Message operations
  async getMessages(userId: string): Promise<Message[]> {
    return await db
      .select()
      .from(messages)
      .where(eq(messages.recipientId, userId))
      .orderBy(desc(messages.createdAt));
  }

  async getMessageById(id: string): Promise<Message | undefined> {
    const [message] = await db
      .select()
      .from(messages)
      .where(eq(messages.id, id));
    return message;
  }

  async createMessage(message: InsertMessage): Promise<Message> {
    const [newMessage] = await db
      .insert(messages)
      .values(message)
      .returning();
    return newMessage;
  }

  async markMessageAsRead(id: string): Promise<void> {
    await db
      .update(messages)
      .set({ isRead: true, readAt: new Date() })
      .where(eq(messages.id, id));
  }

  async getUnreadMessagesCount(userId: string): Promise<number> {
    const [result] = await db
      .select({ count: count() })
      .from(messages)
      .where(and(eq(messages.recipientId, userId), eq(messages.isRead, false)));
    return result.count;
  }

  // Development areas
  async getDevelopmentAreas(): Promise<DevelopmentArea[]> {
    return await db
      .select()
      .from(developmentAreas)
      .where(eq(developmentAreas.isActive, true))
      .orderBy(asc(developmentAreas.name));
  }

  async createDevelopmentArea(name: string, description?: string): Promise<DevelopmentArea> {
    const [area] = await db
      .insert(developmentAreas)
      .values({ name, description })
      .returning();
    return area;
  }

  // Evaluation periods
  async getEvaluationPeriods(): Promise<EvaluationPeriod[]> {
    return await db
      .select()
      .from(evaluationPeriods)
      .where(eq(evaluationPeriods.isActive, true))
      .orderBy(desc(evaluationPeriods.startDate));
  }

  async getCurrentEvaluationPeriod(): Promise<EvaluationPeriod | undefined> {
    const now = new Date();
    const [period] = await db
      .select()
      .from(evaluationPeriods)
      .where(
        and(
          eq(evaluationPeriods.isActive, true),
          sql`${evaluationPeriods.startDate} <= ${now}`,
          sql`${evaluationPeriods.endDate} >= ${now}`
        )
      );
    return period;
  }

  // Enrollment operations
  async getEnrollments(academicYear?: string): Promise<Enrollment[]> {
    let query = db.select().from(enrollments);
    
    if (academicYear) {
      query = query.where(eq(enrollments.academicYear, academicYear));
    }
    
    return await query.orderBy(desc(enrollments.enrollmentDate));
  }

  async createEnrollment(enrollment: InsertEnrollment): Promise<Enrollment> {
    const [newEnrollment] = await db
      .insert(enrollments)
      .values(enrollment)
      .returning();
    return newEnrollment;
  }

  // Payment operations
  async getPayments(enrollmentId?: string): Promise<Payment[]> {
    let query = db.select().from(payments);
    
    if (enrollmentId) {
      query = query.where(eq(payments.enrollmentId, enrollmentId));
    }
    
    return await query.orderBy(desc(payments.paymentDate));
  }

  async createPayment(payment: InsertPayment): Promise<Payment> {
    const [newPayment] = await db
      .insert(payments)
      .values(payment)
      .returning();
    return newPayment;
  }

  // Dashboard statistics
  async getDashboardStats(): Promise<{
    totalStudents: number;
    activeTeachers: number;
    pendingMessages: number;
    todayEvaluations: number;
  }> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [studentsCount] = await db
      .select({ count: count() })
      .from(students)
      .where(eq(students.isActive, true));

    const [teachersCount] = await db
      .select({ count: count() })
      .from(teachers)
      .where(eq(teachers.isActive, true));

    const [messagesCount] = await db
      .select({ count: count() })
      .from(messages)
      .where(eq(messages.isRead, false));

    const [evaluationsCount] = await db
      .select({ count: count() })
      .from(evaluations)
      .where(
        and(
          sql`${evaluations.createdAt} >= ${today}`,
          sql`${evaluations.createdAt} < ${tomorrow}`
        )
      );

    return {
      totalStudents: studentsCount.count,
      activeTeachers: teachersCount.count,
      pendingMessages: messagesCount.count,
      todayEvaluations: evaluationsCount.count,
    };
  }

  // Activity logging
  async logActivity(userId: string, action: string, resource: string, resourceId?: string, details?: any): Promise<void> {
    await db.insert(activityLogs).values({
      userId,
      action,
      resource,
      resourceId,
      details,
    });
  }
}

export const storage = new DatabaseStorage();
