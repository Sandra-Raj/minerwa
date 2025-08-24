import nodemailer from 'nodemailer';
import express from 'express';
import db from '../db.js';  // ✅ Ensure this is your configured DB connection
import dotenv from 'dotenv';
dotenv.config();

const router = express.Router();

router.post('/', async (req, res) => {  
  const { name, email, company, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  const sql = `
    INSERT INTO contact_messages (name, email, company, message)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, email, company, message], async (err, result) => {
    if (err) {
      console.error('Failed to save contact message:', err);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
    try {
      // 4. Send email
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      const mailOptions = {
        from: `"${name}" <${email}>`,
        to: 'sandraraj2003@gmail.com',
        subject: `New Contact Form Submission from ${name}`,
        html: `
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Company:</strong> ${company}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `,
      };

      await transporter.sendMail(mailOptions);

      // 5. Return success
      res.status(200).json({ success: true, message: 'Message sent and saved successfully!' });
    } catch (emailErr) {
      console.error('❌ Failed to send email:', emailErr);
      res.status(500).json({ error: 'Message saved, but email failed to send' });
    }
  });
});


export default router;
