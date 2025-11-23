import request from 'supertest';
import { app } from './index';
import { describe, it, expect, vi } from 'vitest';
import { server } from '../../vitest.setup'; // Import the MSW server
import { HttpResponse, http } from 'msw';

describe('API Endpoints - Email Functionality', () => {
  const validAppointmentData = {
    fullName: "John Doe",
    email: "john.doe@example.com",
    phone: "1234567890",
    preferredDate: "2025-12-25",
    preferredTime: "morning",
    service: "stroke-management",
    reason: "General checkup",
  };

  const validContactData = {
    name: "Jane Doe",
    email: "jane.doe@example.com",
    phone: "0987654321",
    subject: "Inquiry",
    message: "I have a question about your services.",
  };

  describe('POST /api/appointments', () => {
    it('should return 500 if RESEND_API_KEY is missing', async () => {
      // Temporarily remove the API key for this test
      const originalResendApiKey = process.env.RESEND_API_KEY;
      delete process.env.RESEND_API_KEY;

      const res = await request(app)
        .post('/api/appointments')
        .send(validAppointmentData);

      expect(res.statusCode).toEqual(500);
      expect(res.body).toEqual({
        success: false,
        error: "Email service not configured. Please set RESEND_API_KEY."
      });

      // Restore the API key
      process.env.RESEND_API_KEY = originalResendApiKey;
    });

    it('should return 200 and success message on successful appointment booking', async () => {
      const res = await request(app)
        .post('/api/appointments')
        .send(validAppointmentData);

      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe("Appointment request sent successfully");
      expect(res.body.emailId).toBe("mocked-email-id");
    });

    it('should return 500 if Resend API call fails', async () => {
      // Mock Resend to return an error
      server.use(
        http.post('https://api.resend.com/emails', ({ request }) => {
          return HttpResponse.json({
            name: "ResendError",
            message: "Failed to send email",
            statusCode: 429,
          }, { status: 429 });
        })
      );

      const res = await request(app)
        .post('/api/appointments')
        .send(validAppointmentData);

      expect(res.statusCode).toEqual(500);
      expect(res.body).toEqual({
        success: false,
        error: "Failed to send appointment request"
      });
    });

    it('should return 400 for invalid appointment data', async () => {
      const invalidData = { ...validAppointmentData, email: "invalid-email" };
      const res = await request(app)
        .post('/api/appointments')
        .send(invalidData);

      expect(res.statusCode).toEqual(400);
      expect(res.body.success).toBe(false);
      expect(res.body.error).toBe("Invalid appointment data");
      expect(res.body.details).toBeDefined();
    });
  });

  describe('POST /api/contact', () => {
    it('should return 500 if RESEND_API_KEY is missing', async () => {
      // Temporarily remove the API key for this test
      const originalResendApiKey = process.env.RESEND_API_KEY;
      delete process.env.RESEND_API_KEY;

      const res = await request(app)
        .post('/api/contact')
        .send(validContactData);

      expect(res.statusCode).toEqual(500);
      expect(res.body).toEqual({
        success: false,
        error: "Email service not configured. Please set RESEND_API_KEY."
      });

      // Restore the API key
      process.env.RESEND_API_KEY = originalResendApiKey;
    });

    it('should return 200 and success message on successful contact form submission', async () => {
      const res = await request(app)
        .post('/api/contact')
        .send(validContactData);

      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe("Contact message sent successfully");
      expect(res.body.emailId).toBe("mocked-email-id");
    });

    it('should return 500 if Resend API call fails', async () => {
      // Mock Resend to return an error
      server.use(
        http.post('https://api.resend.com/emails', ({ request }) => {
          return HttpResponse.json({
            name: "ResendError",
            message: "Failed to send email",
            statusCode: 429,
          }, { status: 429 });
        })
      );

      const res = await request(app)
        .post('/api/contact')
        .send(validContactData);

      expect(res.statusCode).toEqual(500);
      expect(res.body).toEqual({
        success: false,
        error: "Failed to send contact message"
      });
    });

    it('should return 400 for invalid contact data', async () => {
      const invalidData = { ...validContactData, email: "invalid-email" };
      const res = await request(app)
        .post('/api/contact')
        .send(invalidData);

      expect(res.statusCode).toEqual(400);
      expect(res.body.success).toBe(false);
      expect(res.body.error).toBe("Invalid contact data");
      expect(res.body.details).toBeDefined();
    });
  });
});