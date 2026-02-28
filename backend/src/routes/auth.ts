
import { Router } from 'express';
import { prisma } from '../db';
import { hashPassword, comparePassword } from '../utils/passwords';
import jwt from 'jsonwebtoken';
import { z } from 'zod';

export const router = Router();
const authSchema = z.object({ email: z.string().email(), password: z.string().min(8) });

router.post('/register', async (req, res, next) => {
  try {
    const { email, password } = authSchema.parse(req.body);
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return res.status(409).json({ message: 'Email already in use' });
    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({ data: { email, passwordHash } });
    const token = sign(user.id, user.email);
    res.cookie('session', token, cookieOptions());
    res.status(201).json({ user: { id: user.id, email: user.email } });
  } catch (err) { next(err); }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = authSchema.parse(req.body);
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const ok = await comparePassword(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    const token = sign(user.id, user.email);
    res.cookie('session', token, cookieOptions());
    res.json({ user: { id: user.id, email: user.email } });
  } catch (err) { next(err); }
});

router.post('/logout', (_req, res) => { res.clearCookie('session', { httpOnly: true, sameSite: 'lax', secure: isSecure(), signed: true }); res.status(204).send(); });

function sign(id: string, email: string) { return jwt.sign({ email }, process.env.JWT_SECRET as string, { subject: id, expiresIn: process.env.JWT_EXPIRES_IN || '1d' }); }
function isSecure() { return (process.env.COOKIE_SECURE || 'false') === 'true'; }
function cookieOptions() { return { httpOnly: true, sameSite: 'lax' as const, secure: isSecure(), signed: true, maxAge: 1000*60*60*24 }; }
