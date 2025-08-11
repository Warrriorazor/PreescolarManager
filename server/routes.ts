import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
//import { setupAuth, isAuthenticated } from "./replitAuth";
import { 
  insertStudentSchema, 
  insertTeacherSchema, 
  insertRepresentativeSchema,
  insertEvaluationSchema,
  insertMessageSchema,
  insertEnrollmentSchema,
  insertPaymentSchema
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  //await setupAuth(app);

  // Auth routes
  /*app.get('/api/auth/user', async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });*/

  // Dashboard routes
  app.get('/api/dashboard/stats', async (req, res) => {
    try {
      const stats = await storage.getDashboardStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      res.status(500).json({ message: "Failed to fetch dashboard statistics" });
    }
  });

  // Student routes
  app.get('/api/students', async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      const level = req.query.level as string;
      
      let students;
      if (level) {
        students = await storage.getStudentsByLevel(level);
      } else {
        students = await storage.getStudents(limit, offset);
      }
      
      res.json(students);
    } catch (error) {
      console.error("Error fetching students:", error);
      res.status(500).json({ message: "Failed to fetch students" });
    }
  });

  app.get('/api/students/:id', async (req, res) => {
    try {
      const student = await storage.getStudentById(req.params.id);
      if (!student) {
        return res.status(404).json({ message: "Student not found" });
      }
      res.json(student);
    } catch (error) {
      console.error("Error fetching student:", error);
      res.status(500).json({ message: "Failed to fetch student" });
    }
  });

  app.post('/api/students', async (req: any, res) => {
    try {
      const validatedData = insertStudentSchema.parse(req.body);
      const student = await storage.createStudent(validatedData);
      
      // Log activity
      await storage.logActivity(req.user.claims.sub, 'CREATE', 'student', student.id);
      
      res.status(201).json(student);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating student:", error);
      res.status(500).json({ message: "Failed to create student" });
    }
  });

  app.put('/api/students/:id', async (req: any, res) => {
    try {
      const validatedData = insertStudentSchema.partial().parse(req.body);
      const student = await storage.updateStudent(req.params.id, validatedData);
      
      // Log activity
      await storage.logActivity(req.user.claims.sub, 'UPDATE', 'student', req.params.id);
      
      res.json(student);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error updating student:", error);
      res.status(500).json({ message: "Failed to update student" });
    }
  });

  app.delete('/api/students/:id', async (req: any, res) => {
    try {
      await storage.deleteStudent(req.params.id);
      
      // Log activity
      await storage.logActivity(req.user.claims.sub, 'DELETE', 'student', req.params.id);
      
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting student:", error);
      res.status(500).json({ message: "Failed to delete student" });
    }
  });

  // Teacher routes
  app.get('/api/teachers', async (req, res) => {
    try {
      const teachers = await storage.getTeachers();
      res.json(teachers);
    } catch (error) {
      console.error("Error fetching teachers:", error);
      res.status(500).json({ message: "Failed to fetch teachers" });
    }
  });

  app.post('/api/teachers', async (req: any, res) => {
    try {
      const validatedData = insertTeacherSchema.parse(req.body);
      const teacher = await storage.createTeacher(validatedData);
      
      // Log activity
      await storage.logActivity(req.user.claims.sub, 'CREATE', 'teacher', teacher.id);
      
      res.status(201).json(teacher);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating teacher:", error);
      res.status(500).json({ message: "Failed to create teacher" });
    }
  });

  // Representative routes
  app.get('/api/representatives', async (req, res) => {
    try {
      const representatives = await storage.getRepresentatives();
      res.json(representatives);
    } catch (error) {
      console.error("Error fetching representatives:", error);
      res.status(500).json({ message: "Failed to fetch representatives" });
    }
  });

  app.post('/api/representatives', async (req: any, res) => {
    try {
      const validatedData = insertRepresentativeSchema.parse(req.body);
      const representative = await storage.createRepresentative(validatedData);
      
      // Log activity
      await storage.logActivity(req.user.claims.sub, 'CREATE', 'representative', representative.id);
      
      res.status(201).json(representative);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating representative:", error);
      res.status(500).json({ message: "Failed to create representative" });
    }
  });

  // Evaluation routes
  app.get('/api/evaluations', async (req, res) => {
    try {
      const studentId = req.query.studentId as string;
      const periodId = req.query.periodId as string;
      const evaluations = await storage.getEvaluations(studentId, periodId);
      res.json(evaluations);
    } catch (error) {
      console.error("Error fetching evaluations:", error);
      res.status(500).json({ message: "Failed to fetch evaluations" });
    }
  });

  app.post('/api/evaluations', async (req: any, res) => {
    try {
      const validatedData = insertEvaluationSchema.parse(req.body);
      const evaluation = await storage.createEvaluation(validatedData);
      
      // Log activity
      await storage.logActivity(req.user.claims.sub, 'CREATE', 'evaluation', evaluation.id);
      
      res.status(201).json(evaluation);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating evaluation:", error);
      res.status(500).json({ message: "Failed to create evaluation" });
    }
  });

  // Development areas routes
  app.get('/api/development-areas',  async (req, res) => {
    try {
      const areas = await storage.getDevelopmentAreas();
      res.json(areas);
    } catch (error) {
      console.error("Error fetching development areas:", error);
      res.status(500).json({ message: "Failed to fetch development areas" });
    }
  });

  // Evaluation periods routes
  app.get('/api/evaluation-periods',  async (req, res) => {
    try {
      const periods = await storage.getEvaluationPeriods();
      res.json(periods);
    } catch (error) {
      console.error("Error fetching evaluation periods:", error);
      res.status(500).json({ message: "Failed to fetch evaluation periods" });
    }
  });

  app.get('/api/evaluation-periods/current',  async (req, res) => {
    try {
      const period = await storage.getCurrentEvaluationPeriod();
      res.json(period);
    } catch (error) {
      console.error("Error fetching current evaluation period:", error);
      res.status(500).json({ message: "Failed to fetch current evaluation period" });
    }
  });

  // Message routes
  app.get('/api/messages',  async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const messages = await storage.getMessages(userId);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  app.get('/api/messages/unread-count',  async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const count = await storage.getUnreadMessagesCount(userId);
      res.json({ count });
    } catch (error) {
      console.error("Error fetching unread messages count:", error);
      res.status(500).json({ message: "Failed to fetch unread messages count" });
    }
  });

  app.post('/api/messages',  async (req: any, res) => {
    try {
      const validatedData = insertMessageSchema.parse({
        ...req.body,
        senderId: req.user.claims.sub
      });
      const message = await storage.createMessage(validatedData);
      
      // Log activity
      await storage.logActivity(req.user.claims.sub, 'CREATE', 'message', message.id);
      
      res.status(201).json(message);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating message:", error);
      res.status(500).json({ message: "Failed to create message" });
    }
  });

  app.put('/api/messages/:id/read',  async (req: any, res) => {
    try {
      await storage.markMessageAsRead(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error marking message as read:", error);
      res.status(500).json({ message: "Failed to mark message as read" });
    }
  });

  // Enrollment routes
  app.get('/api/enrollments',  async (req, res) => {
    try {
      const academicYear = req.query.academicYear as string;
      const enrollments = await storage.getEnrollments(academicYear);
      res.json(enrollments);
    } catch (error) {
      console.error("Error fetching enrollments:", error);
      res.status(500).json({ message: "Failed to fetch enrollments" });
    }
  });

  app.post('/api/enrollments',  async (req: any, res) => {
    try {
      const validatedData = insertEnrollmentSchema.parse(req.body);
      const enrollment = await storage.createEnrollment(validatedData);
      
      // Log activity
      await storage.logActivity(req.user.claims.sub, 'CREATE', 'enrollment', enrollment.id);
      
      res.status(201).json(enrollment);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating enrollment:", error);
      res.status(500).json({ message: "Failed to create enrollment" });
    }
  });

  // Payment routes
  app.get('/api/payments',  async (req, res) => {
    try {
      const enrollmentId = req.query.enrollmentId as string;
      const payments = await storage.getPayments(enrollmentId);
      res.json(payments);
    } catch (error) {
      console.error("Error fetching payments:", error);
      res.status(500).json({ message: "Failed to fetch payments" });
    }
  });

  app.post('/api/payments',  async (req: any, res) => {
    try {
      const validatedData = insertPaymentSchema.parse(req.body);
      const payment = await storage.createPayment(validatedData);
      
      // Log activity
      await storage.logActivity(req.user.claims.sub, 'CREATE', 'payment', payment.id);
      
      res.status(201).json(payment);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating payment:", error);
      res.status(500).json({ message: "Failed to create payment" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
