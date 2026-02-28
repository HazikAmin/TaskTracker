
import { Router } from 'express';
import { prisma } from '../db';
import { requireAuth } from '../middleware/auth';
import { z } from 'zod';
export const router = Router();
router.use(requireAuth);
const TaskInput = z.object({ title: z.string().min(1), description: z.string().default(''), status: z.enum(['TODO','IN_PROGRESS','DONE']).default('TODO'), dueDate: z.string().datetime().optional().nullable(), tags: z.array(z.string()).default([]) });
router.get('/', async (req, res, next) => { try { /* @ts-ignore */ const userId = req.user.id as string; const tasks = await prisma.task.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } }); res.json({ tasks }); } catch (err) { next(err); } });
router.post('/', async (req, res, next) => { try { const data = TaskInput.parse(req.body); /* @ts-ignore */ const userId = req.user.id as string; const task = await prisma.task.create({ data: { ...data, userId } }); res.status(201).json({ task }); } catch (err) { next(err); } });
router.patch('/:id', async (req, res, next) => { try { const data = TaskInput.partial().parse(req.body); /* @ts-ignore */ const userId = req.user.id as string; const id = req.params.id; const task = await prisma.task.update({ where: { id, userId }, data }); res.json({ task }); } catch (err) { next(err); } });
router.delete('/:id', async (req, res, next) => { try { /* @ts-ignore */ const userId = req.user.id as string; const id = req.params.id; await prisma.task.delete({ where: { id, userId } }); res.status(204).send(); } catch (err) { next(err); } });
