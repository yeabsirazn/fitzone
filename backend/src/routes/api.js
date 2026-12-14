const express = require('express');
const rateLimit = require('express-rate-limit');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { z } = require('zod');

const prisma = require('../config/database');
const env = require('../config/env');
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');
const validate = require('../middleware/validate');
const { paginate } = require('../utils/response');

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, message: 'Too many login attempts. Try again later.' },
});

const idParams = z.object({ id: z.string().min(1) });
const listQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().optional(),
  sort: z.string().optional(),
  category: z.string().optional(),
  status: z.string().optional(),
  membership: z.string().optional(),
  level: z.string().optional(),
});

function listOptions(query) {
  const page = query.page || 1;
  const limit = query.limit || 20;
  return {
    page,
    limit,
    skip: (page - 1) * limit,
    take: limit,
  };
}

function cookieOptions() {
  return {
    httpOnly: true,
    secure: env.cookieSecure,
    sameSite: env.cookieSecure ? 'none' : 'lax',
    maxAge: 8 * 60 * 60 * 1000,
    path: '/',
  };
}

router.get('/health', (req, res) => res.json({ success: true, status: 'ok' }));

router.post('/auth/login',
  loginLimiter,
  validate(z.object({
    body: z.object({
      email: z.string().email(),
      password: z.string().min(8),
    }),
  })),
  async (req, res, next) => {
    try {
      const { email, password } = req.validated.body;
      const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
      if (!user || !user.isActive || !(await bcrypt.compare(password, user.passwordHash))) {
        return res.status(401).json({ success: false, message: 'Invalid email or password.' });
      }
      const token = jwt.sign({ role: user.role }, env.jwtSecret, { subject: user.id, expiresIn: env.jwtExpiresIn });
      res.cookie('fitzone_access', token, cookieOptions());
      res.json({
        success: true,
        data: { id: user.id, fullName: user.fullName, email: user.email, role: user.role },
      });
    } catch (error) { next(error); }
  });

router.post('/auth/logout', (req, res) => {
  res.clearCookie('fitzone_access', { ...cookieOptions(), maxAge: undefined });
  res.json({ success: true, message: 'Logged out.' });
});

router.get('/auth/me', authenticate, (req, res) => res.json({ success: true, data: req.user }));

const staffOrAdmin = [authenticate, authorize('ADMIN', 'STAFF')];

// Public read endpoints
router.get('/programs', validate(z.object({ query: listQuery })), async (req, res, next) => {
  try {
    const { page, limit, skip, take } = listOptions(req.validated.query);
    const q = req.validated.query;
    const where = {
      isActive: true,
      ...(q.category ? { category: { equals: q.category, mode: 'insensitive' } } : {}),
      ...(q.level ? { level: { equals: q.level, mode: 'insensitive' } } : {}),
      ...(q.search ? { OR: [
        { name: { contains: q.search, mode: 'insensitive' } },
        { description: { contains: q.search, mode: 'insensitive' } },
      ] } : {}),
    };
    const [total, data] = await Promise.all([
      prisma.program.count({ where }),
      prisma.program.findMany({ where, skip, take, orderBy: { createdAt: 'desc' } }),
    ]);
    res.json(paginate(page, limit, total, data));
  } catch (error) { next(error); }
});

router.get('/trainers', validate(z.object({ query: listQuery })), async (req, res, next) => {
  try {
    const { page, limit, skip, take } = listOptions(req.validated.query);
    const q = req.validated.query;
    const where = {
      isActive: true,
      ...(q.search ? { OR: [
        { fullName: { contains: q.search, mode: 'insensitive' } },
        { specialty: { contains: q.search, mode: 'insensitive' } },
      ] } : {}),
    };
    const [total, data] = await Promise.all([
      prisma.trainer.count({ where }),
      prisma.trainer.findMany({ where, skip, take, orderBy: { createdAt: 'desc' } }),
    ]);
    res.json(paginate(page, limit, total, data));
  } catch (error) { next(error); }
});

router.get('/settings', async (req, res, next) => {
  try {
    const settings = await prisma.setting.findUnique({ where: { id: 'singleton' } });
    res.json({ success: true, data: settings });
  } catch (error) { next(error); }
});

router.get('/membership-plans', async (req, res, next) => {
  try {
    const data = await prisma.membershipPlan.findMany({
      where: { isActive: true },
      orderBy: { price: 'asc' },
    });
    res.json({ success: true, data });
  } catch (error) { next(error); }
});

const messageSchema = z.object({
  body: z.object({
    name: z.string().trim().min(1).max(100),
    email: z.string().trim().email().max(254),
    phone: z.string().trim().max(30).optional().default(''),
    subject: z.string().trim().max(150).optional(),
    message: z.string().trim().min(1).max(5000),
  }),
});
router.post('/messages', validate(messageSchema), async (req, res, next) => {
  try {
    const data = await prisma.message.create({ data: req.validated.body });
    res.status(201).json({ success: true, data });
  } catch (error) { next(error); }
});

// Members
const memberCreate = z.object({
  body: z.object({
    fullName: z.string().trim().min(1).max(100),
    email: z.string().trim().email().max(254),
    phone: z.string().trim().min(3).max(30),
    membershipName: z.string().trim().max(50).optional(),
    status: z.enum(['ACTIVE', 'INACTIVE', 'ARCHIVED']).optional(),
  }),
});

router.use('/members', ...staffOrAdmin);
router.get('/members', validate(z.object({ query: listQuery })), async (req, res, next) => {
  try {
    const q = req.validated.query;
    const { page, limit, skip, take } = listOptions(q);
    const where = {
      deletedAt: null,
      ...(q.status ? { status: q.status } : {}),
      ...(q.membership ? { membershipName: q.membership } : {}),
      ...(q.search ? { OR: [
        { fullName: { contains: q.search, mode: 'insensitive' } },
        { email: { contains: q.search, mode: 'insensitive' } },
        { phone: { contains: q.search } },
      ] } : {}),
    };
    const [total, data] = await Promise.all([
      prisma.member.count({ where }),
      prisma.member.findMany({ where, skip, take, orderBy: { createdAt: 'desc' } }),
    ]);
    res.json(paginate(page, limit, total, data));
  } catch (error) { next(error); }
});
router.get('/members/:id', validate(z.object({ params: idParams })), async (req, res, next) => {
  try {
    const data = await prisma.member.findFirst({ where: { id: req.params.id, deletedAt: null }, include: { memberships: true } });
    if (!data) return res.status(404).json({ success: false, message: 'Member not found.' });
    res.json({ success: true, data });
  } catch (error) { next(error); }
});
router.post('/members', validate(memberCreate), async (req, res, next) => {
  try {
    const data = await prisma.member.create({ data: req.validated.body });
    res.status(201).json({ success: true, data });
  } catch (error) { next(error); }
});
router.patch('/members/:id', validate(z.object({ params: idParams, body: memberCreate.shape.body.partial() })), async (req, res, next) => {
  try {
    const data = await prisma.member.update({ where: { id: req.params.id }, data: req.validated.body });
    res.json({ success: true, data });
  } catch (error) { next(error); }
});
router.delete('/members/:id', validate(z.object({ params: idParams })), async (req, res, next) => {
  try {
    const data = await prisma.member.update({ where: { id: req.params.id }, data: { deletedAt: new Date(), status: 'ARCHIVED' } });
    res.json({ success: true, data });
  } catch (error) { next(error); }
});

// CRUD helper routes
const trainerBody = z.object({
  fullName: z.string().trim().min(1).max(100),
  specialty: z.string().trim().min(1).max(100),
  experience: z.string().trim().min(1).max(100),
  description: z.string().trim().min(1).max(5000),
  image: z.string().trim().optional(),
  phone: z.string().trim().optional(),
  email: z.string().email().optional().or(z.literal('')),
  socialLinks: z.any().optional(),
  isActive: z.boolean().optional(),
});
router.use('/trainers', authenticate);
router.post('/trainers', authorize('ADMIN', 'STAFF'), validate(z.object({ body: trainerBody })), async (req, res, next) => {
  try { res.status(201).json({ success: true, data: await prisma.trainer.create({ data: req.validated.body }) }); } catch (e) { next(e); }
});
router.patch('/trainers/:id', authorize('ADMIN', 'STAFF'), validate(z.object({ params: idParams, body: trainerBody.partial() })), async (req, res, next) => {
  try { res.json({ success: true, data: await prisma.trainer.update({ where: { id: req.params.id }, data: req.validated.body }) }); } catch (e) { next(e); }
});
router.delete('/trainers/:id', authorize('ADMIN'), validate(z.object({ params: idParams })), async (req, res, next) => {
  try { res.json({ success: true, data: await prisma.trainer.update({ where: { id: req.params.id }, data: { isActive: false } }) }); } catch (e) { next(e); }
});

const programBody = z.object({
  name: z.string().trim().min(1).max(100),
  category: z.string().trim().min(1).max(100),
  description: z.string().trim().min(1).max(5000),
  duration: z.string().trim().min(1).max(100),
  level: z.string().trim().min(1).max(100),
  image: z.string().trim().optional(),
  price: z.coerce.number().nonnegative().optional(),
  isActive: z.boolean().optional(),
});
router.use('/programs', authenticate);
router.post('/programs', authorize('ADMIN', 'STAFF'), validate(z.object({ body: programBody })), async (req, res, next) => {
  try { res.status(201).json({ success: true, data: await prisma.program.create({ data: req.validated.body }) }); } catch (e) { next(e); }
});
router.patch('/programs/:id', authorize('ADMIN', 'STAFF'), validate(z.object({ params: idParams, body: programBody.partial() })), async (req, res, next) => {
  try { res.json({ success: true, data: await prisma.program.update({ where: { id: req.params.id }, data: req.validated.body }) }); } catch (e) { next(e); }
});
router.delete('/programs/:id', authorize('ADMIN'), validate(z.object({ params: idParams })), async (req, res, next) => {
  try { res.json({ success: true, data: await prisma.program.update({ where: { id: req.params.id }, data: { isActive: false } }) }); } catch (e) { next(e); }
});

// Membership plans and assigned memberships
router.use('/memberships', ...staffOrAdmin);
router.get('/memberships', validate(z.object({ query: listQuery })), async (req, res, next) => {
  try {
    const q = req.validated.query;
    const { page, limit, skip, take } = listOptions(q);
    const [total, data] = await Promise.all([
      prisma.membership.count(),
      prisma.membership.findMany({ skip, take, include: { member: true, plan: true, program: true }, orderBy: { createdAt: 'desc' } }),
    ]);
    res.json(paginate(page, limit, total, data));
  } catch (e) { next(e); }
});
router.post('/memberships', validate(z.object({ body: z.object({
  memberId: z.string().min(1),
  planId: z.string().min(1).optional(),
  programId: z.string().min(1).optional(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  status: z.enum(['ACTIVE', 'EXPIRED', 'CANCELLED', 'PENDING']).optional(),
}).refine((body) => body.endDate > body.startDate, { message: 'End date must be after start date.', path: ['endDate'] }) })), async (req, res, next) => {
  try { res.status(201).json({ success: true, data: await prisma.membership.create({ data: req.validated.body }) }); } catch (e) { next(e); }
});

// Payments
router.use('/payments', ...staffOrAdmin);
router.get('/payments', validate(z.object({ query: listQuery })), async (req, res, next) => {
  try {
    const q = req.validated.query;
    const { page, limit, skip, take } = listOptions(q);
    const [total, data] = await Promise.all([
      prisma.payment.count(),
      prisma.payment.findMany({ skip, take, include: { member: true, membership: true }, orderBy: { paymentDate: 'desc' } }),
    ]);
    res.json(paginate(page, limit, total, data));
  } catch (e) { next(e); }
});
router.post('/payments', validate(z.object({ body: z.object({
  memberId: z.string().min(1),
  membershipId: z.string().min(1).optional(),
  amount: z.coerce.number().positive(),
  currency: z.literal('ETB').default('ETB'),
  method: z.enum(['CASH', 'BANK_TRANSFER', 'MOBILE_MONEY', 'CARD', 'OTHER']),
  paymentDate: z.coerce.date().optional(),
  transactionReference: z.string().trim().min(1).max(100).optional(),
}) })), async (req, res, next) => {
  try {
    const data = await prisma.payment.create({
      data: { ...req.validated.body, recordedById: req.user.id },
    });
    res.status(201).json({ success: true, data });
  } catch (e) { next(e); }
});

// Attendance
router.use('/attendance', ...staffOrAdmin);
router.get('/attendance', validate(z.object({ query: listQuery })), async (req, res, next) => {
  try {
    const q = req.validated.query;
    const { page, limit, skip, take } = listOptions(q);
    const [total, data] = await Promise.all([
      prisma.attendance.count(),
      prisma.attendance.findMany({ skip, take, include: { member: true }, orderBy: { checkedInAt: 'desc' } }),
    ]);
    res.json(paginate(page, limit, total, data));
  } catch (e) { next(e); }
});
router.post('/attendance/check-in', validate(z.object({ body: z.object({ memberId: z.string().min(1) }) })), async (req, res, next) => {
  try {
    const open = await prisma.attendance.findFirst({
      where: { memberId: req.validated.body.memberId, checkedOutAt: null },
      orderBy: { checkedInAt: 'desc' },
    });
    if (open) return res.status(409).json({ success: false, message: 'Member already has an open check-in.' });
    const data = await prisma.attendance.create({
      data: { memberId: req.validated.body.memberId, checkedInAt: new Date(), recordedById: req.user.id },
    });
    res.status(201).json({ success: true, data });
  } catch (e) { next(e); }
});
router.post('/attendance/check-out', validate(z.object({ body: z.object({ memberId: z.string().min(1) }) })), async (req, res, next) => {
  try {
    const open = await prisma.attendance.findFirst({
      where: { memberId: req.validated.body.memberId, checkedOutAt: null },
      orderBy: { checkedInAt: 'desc' },
    });
    if (!open) return res.status(404).json({ success: false, message: 'No open check-in found.' });
    const data = await prisma.attendance.update({ where: { id: open.id }, data: { checkedOutAt: new Date() } });
    res.json({ success: true, data });
  } catch (e) { next(e); }
});

// Messages management
router.use('/messages', authenticate);
router.get('/messages', authorize('ADMIN', 'STAFF'), validate(z.object({ query: listQuery })), async (req, res, next) => {
  try {
    const q = req.validated.query;
    const { page, limit, skip, take } = listOptions(q);
    const where = q.status ? { status: q.status === 'Read' ? 'READ' : 'UNREAD' } : {};
    const [total, data] = await Promise.all([
      prisma.message.count({ where }),
      prisma.message.findMany({ where, skip, take, orderBy: { createdAt: 'desc' } }),
    ]);
    res.json(paginate(page, limit, total, data));
  } catch (e) { next(e); }
});
router.patch('/messages/:id', authorize('ADMIN', 'STAFF'), validate(z.object({ params: idParams, body: z.object({ status: z.enum(['READ', 'UNREAD']) }) })), async (req, res, next) => {
  try { res.json({ success: true, data: await prisma.message.update({ where: { id: req.params.id }, data: req.validated.body }) }); } catch (e) { next(e); }
});
router.delete('/messages/:id', authorize('ADMIN'), validate(z.object({ params: idParams })), async (req, res, next) => {
  try { await prisma.message.delete({ where: { id: req.params.id } }); res.status(204).send(); } catch (e) { next(e); }
});

// Settings
router.patch('/settings', authenticate, authorize('ADMIN'), validate(z.object({ body: z.object({
  gymName: z.string().trim().min(1).max(100),
  phone: z.string().trim().min(3).max(30),
  email: z.string().trim().email().max(254),
  address: z.string().trim().min(1).max(200),
  hours: z.string().trim().min(1).max(200),
}) })), async (req, res, next) => {
  try {
    const data = await prisma.setting.upsert({
      where: { id: 'singleton' },
      update: req.validated.body,
      create: { id: 'singleton', ...req.validated.body },
    });
    res.json({ success: true, data });
  } catch (e) { next(e); }
});

// Dashboard
router.get('/dashboard/stats', ...staffOrAdmin, async (req, res, next) => {
  try {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayEnd = new Date(todayStart);
    todayEnd.setDate(todayEnd.getDate() + 1);

    const [memberTotal, activeMembers, inactiveMembers, trainers, programs, attendanceToday, payments] = await Promise.all([
      prisma.member.count({ where: { deletedAt: null } }),
      prisma.member.count({ where: { deletedAt: null, status: 'ACTIVE' } }),
      prisma.member.count({ where: { deletedAt: null, status: 'INACTIVE' } }),
      prisma.trainer.count({ where: { isActive: true } }),
      prisma.program.count({ where: { isActive: true } }),
      prisma.attendance.count({ where: { checkedInAt: { gte: todayStart, lt: todayEnd } } }),
      prisma.payment.aggregate({ where: { status: 'RECORDED' }, _sum: { amount: true } }),
    ]);
    res.json({
      success: true,
      data: {
        members: memberTotal,
        activeMembers,
        inactiveMembers,
        trainers,
        programs,
        messages: await prisma.message.count({ where: { status: 'UNREAD' } }),
        attendanceToday,
        membershipRevenue: payments._sum.amount ? String(payments._sum.amount) : '0',
      },
    });
  } catch (e) { next(e); }
});
router.get('/dashboard/recent-members', ...staffOrAdmin, async (req, res, next) => {
  try {
    const data = await prisma.member.findMany({ where: { deletedAt: null }, take: 5, orderBy: { createdAt: 'desc' } });
    res.json({ success: true, data });
  } catch (e) { next(e); }
});
router.get('/dashboard/recent-payments', ...staffOrAdmin, async (req, res, next) => {
  try {
    const data = await prisma.payment.findMany({ take: 5, include: { member: true }, orderBy: { paymentDate: 'desc' } });
    res.json({ success: true, data });
  } catch (e) { next(e); }
});

module.exports = router;
