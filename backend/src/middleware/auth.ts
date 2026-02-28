
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  // @ts-ignore
  const token = req.signedCookies?.session;
  if (!token) return res.status(401).json({ message: 'Unauthorized' });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET as string) as any;
    // @ts-ignore
    req.user = { id: payload.sub, email: payload.email };
    next();
  } catch (err) { return res.status(401).json({ message: 'Unauthorized' }); }
}
