import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import {
  getSchoolSettings,
  getStudents,
  getSubjects,
  getAttendance,
  getScores,
  getSchedule,
  getJournal,
} from "./sheets";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  data: router({
    schoolSettings: publicProcedure.query(async () => {
      try {
        return await getSchoolSettings();
      } catch (error) {
        console.error("Error fetching school settings:", error);
        return null;
      }
    }),

    students: publicProcedure.query(async () => {
      try {
        return await getStudents();
      } catch (error) {
        console.error("Error fetching students:", error);
        return [];
      }
    }),

    subjects: publicProcedure.query(async () => {
      try {
        return await getSubjects();
      } catch (error) {
        console.error("Error fetching subjects:", error);
        return [];
      }
    }),

    attendance: publicProcedure.query(async () => {
      try {
        return await getAttendance();
      } catch (error) {
        console.error("Error fetching attendance:", error);
        return [];
      }
    }),

    scores: publicProcedure.query(async () => {
      try {
        return await getScores();
      } catch (error) {
        console.error("Error fetching scores:", error);
        return [];
      }
    }),

    schedule: publicProcedure.query(async () => {
      try {
        return await getSchedule();
      } catch (error) {
        console.error("Error fetching schedule:", error);
        return [];
      }
    }),

    journal: publicProcedure.query(async () => {
      try {
        return await getJournal();
      } catch (error) {
        console.error("Error fetching journal:", error);
        return [];
      }
    }),
  }),
});

export type AppRouter = typeof appRouter;
