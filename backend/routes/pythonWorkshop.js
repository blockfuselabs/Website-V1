const express = require('express');
const Joi = require('joi');
const { UniqueConstraintError } = require('sequelize');
const { WorkshopRegistration } = require('../models');
const validate = require('../middlewares/validateMiddleware');
const auth = require('../middlewares/authMiddleware');
const { sendConfirmationEmail } = require('../utils/resend');
const { escHtml } = require('../utils/escHtml');

const router = express.Router();
const text = (max) => Joi.string().trim().max(max);
const optionalText = (max) => text(max).allow('').default('');
const registrationSchema = Joi.object({
  fullName: text(160).required(),
  email: Joi.string().trim().lowercase().email().max(254).required(),
  phone: text(40).required(),
  state: text(160).required(),
  ageRange: Joi.string().valid('Under 18', '18–24', '25–34', '35–44', '45 or older').required(),
  gender: Joi.string().valid('Female', 'Male', 'Non-binary', 'Prefer not to say', '').default(''),
  experience: Joi.string().valid('Complete beginner', 'Some self-study', 'Beginner projects', 'Early-career developer').required(),
  laptop: Joi.string().valid('I can bring a laptop', 'I need help with a laptop', 'Not sure yet').required(),
  background: text(1000).required(),
  github: Joi.string().uri({ scheme: ['https', 'http'] }).max(255).allow('').default(''),
  motivation: text(2000).required(),
  accessibility: optionalText(1000),
  conductConsent: Joi.boolean().valid(true).required(),
  privacyConsent: Joi.boolean().valid(true).required(),
});
const reportSchema = Joi.object({
  contact: Joi.string().email().max(254).allow('').default(''),
  details: text(5000).required(),
});

router.post('/registrations', validate(registrationSchema), async (req, res) => {
  const { email, ...application } = req.body;
  try {
    await WorkshopRegistration.create({ email, application });
  } catch (err) {
    if (err instanceof UniqueConstraintError) {
      return res.status(409).json({ success: false, error: 'An application with this email has already been received.' });
    }
    console.error('Workshop registration could not be saved:', err.message);
    return res.status(500).json({ success: false, error: 'Unable to save your application. Please try again.' });
  }
  try {
    const sent = await sendConfirmationEmail({
      to: email,
      subject: 'Python & Agentic AI Workshop application received | Blockfuse Labs',
      html: `<p>Hi ${escHtml(application.fullName)},</p><p>We received your application for the Python &amp; Agentic AI Workshop. The organisers will contact selected participants by email.</p><p>Blockfuse Labs</p>`,
    });
    if (!sent) console.error('Workshop confirmation email was not delivered.');
  } catch (err) {
    console.error('Workshop confirmation email failed:', err.message);
  }
  return res.status(201).json({ success: true, data: { received: true } });
});

// Reports go only to the designated contact and are never included in registration exports.
router.post('/reports', validate(reportSchema), async (req, res) => {
  const to = process.env.WORKSHOP_REPORT_EMAIL;
  if (!to) return res.status(503).json({ success: false, error: 'Confidential reporting is not available yet. Please speak to a venue organiser.' });
  try {
    const sent = await sendConfirmationEmail({
      to,
      subject: 'Confidential workshop conduct report',
      html: `<p>Safe contact: ${escHtml(req.body.contact || 'Not provided')}</p><p style="white-space:pre-wrap">${escHtml(req.body.details)}</p>`,
    });
    if (!sent) throw new Error('Delivery failed');
    return res.status(201).json({ success: true, data: { delivered: true } });
  } catch (err) {
    console.error('Workshop report delivery failed:', err.message);
    return res.status(503).json({ success: false, error: 'Your report could not be delivered. Please try again or speak to a venue organiser.' });
  }
});

const columns = ['email', 'fullName', 'phone', 'ageRange', 'gender', 'state', 'background', 'experience', 'github', 'motivation', 'laptop', 'accessibility', 'conductConsent', 'privacyConsent', 'status', 'createdAt'];
function csvCell(value) {
  let str = String(value ?? '');
  // Keep spreadsheet applications from interpreting submitted text as a formula.
  if (/^[\s]*[=+@-]/.test(str)) str = "'" + str;
  return '"' + str.replace(/"/g, '""') + '"';
}
router.get('/registrations.csv', auth, async (_req, res) => {
  try {
    const rows = await WorkshopRegistration.findAll({ order: [['createdAt', 'DESC']] });
    const csv = [columns.map(csvCell).join(','), ...rows.map(row => {
      const values = { ...row.application, email: row.email, status: row.status, createdAt: row.createdAt.toISOString() };
      return columns.map(key => csvCell(values[key])).join(',');
    })].join('\r\n');
    res.type('text/csv').attachment('python-workshop-registrations.csv').send('\uFEFF' + csv);
  } catch (err) {
    console.error('Workshop export failed:', err.message);
    res.status(500).json({ success: false, error: 'Unable to export registrations.' });
  }
});
router.get('/registrations', auth, async (_req, res) => {
  try {
    const data = await WorkshopRegistration.findAll({ order: [['createdAt', 'DESC']] });
    res.json({ success: true, data });
  } catch {
    res.status(500).json({ success: false, error: 'Unable to load registrations.' });
  }
});

module.exports = router;
