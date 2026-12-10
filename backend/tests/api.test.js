import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { PassThrough } from 'node:stream';
import { createApp } from '../src/app.js';
import { createFormRateLimiter } from '../src/middleware/rateLimiter.js';
import ContactMessage from '../src/models/ContactMessage.js';
import HireEnquiry from '../src/models/HireEnquiry.js';

/**
 * Invokes an Express app directly in-memory over Node streams without binding a TCP socket.
 */
const dispatch = (app, method, path, rawPayload, headers = {}) =>
  new Promise((resolve, reject) => {
    const reqSocket = new PassThrough();
    reqSocket.remoteAddress = '127.0.0.1';

    const req = new http.IncomingMessage(reqSocket);
    req.method = method;
    req.url = path;

    const payloadStr =
      rawPayload === undefined
        ? null
        : typeof rawPayload === 'string'
        ? rawPayload
        : JSON.stringify(rawPayload);

    req.headers = {
      host: 'localhost:5000',
      ...(payloadStr !== null
        ? {
            'content-type': 'application/json',
            'content-length': String(Buffer.byteLength(payloadStr)),
          }
        : {}),
      ...headers,
    };

    const resSocket = new PassThrough();
    const chunks = [];
    resSocket.on('data', (chunk) => chunks.push(chunk));

    const res = new http.ServerResponse(req);
    res.assignSocket(resSocket);

    res.on('finish', () => {
      const fullOutput = Buffer.concat(chunks).toString('utf8');
      const headerEndIdx = fullOutput.indexOf('\r\n\r\n');
      const rawBody = headerEndIdx !== -1 ? fullOutput.slice(headerEndIdx + 4) : fullOutput;
      let parsedBody = rawBody;
      try {
        parsedBody = JSON.parse(rawBody);
      } catch {
        // Keep raw body when response is not JSON
      }
      resolve({ status: res.statusCode, body: parsedBody, headers: res.getHeaders() });
    });

    res.on('error', reject);

    app(req, res);

    if (payloadStr !== null) {
      req.push(payloadStr);
    }
    req.push(null);
  });

const requestJson = (app, method, path, body) => dispatch(app, method, path, body);
const requestRaw = (app, method, path, rawBody) => dispatch(app, method, path, rawBody);

describe('Mongoose Models', () => {
  it('configures expected collection names and enforces required fields', () => {
    assert.equal(ContactMessage.collection.collectionName, 'contact_messages');
    assert.equal(HireEnquiry.collection.collectionName, 'hire_enquiries');

    const invalidContact = new ContactMessage({});
    const contactValidation = invalidContact.validateSync();
    assert.ok(contactValidation.errors.name);
    assert.ok(contactValidation.errors.email);
    assert.ok(contactValidation.errors.message);

    const invalidHire = new HireEnquiry({});
    const hireValidation = invalidHire.validateSync();
    assert.ok(hireValidation.errors.recruiterName);
    assert.ok(hireValidation.errors.companyName);
    assert.ok(hireValidation.errors.email);
    assert.ok(hireValidation.errors.jobRole);
    assert.ok(hireValidation.errors.message);
  });
});

describe('Portfolio Backend REST API', () => {
  let storedContacts;
  let storedHires;
  let sentContactMails;
  let sentHireMails;

  beforeEach(() => {
    storedContacts = [];
    storedHires = [];
    sentContactMails = [];
    sentHireMails = [];
  });

  const buildTestApp = (extra = {}) =>
    createApp({
      isDatabaseConnected: () => true,
      isMailerConfigured: () => true,
      ContactMessage: {
        create: async (doc) => {
          const record = { ...doc, _id: `contact_${storedContacts.length + 1}`, createdAt: new Date().toISOString() };
          storedContacts.push(record);
          return record;
        },
      },
      HireEnquiry: {
        create: async (doc) => {
          const record = { ...doc, _id: `hire_${storedHires.length + 1}`, createdAt: new Date().toISOString() };
          storedHires.push(record);
          return record;
        },
      },
      sendContactNotification: async (data) => {
        sentContactMails.push(data);
        return { sent: true };
      },
      sendHireNotification: async (data) => {
        sentHireMails.push(data);
        return { sent: true };
      },
      ...extra,
    });

  it('GET /api/health returns database and mailer status', async () => {
    const app = buildTestApp();
    const res = await requestJson(app, 'GET', '/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.database.name, 'aashiq_portfolio');
    assert.equal(res.body.database.connected, true);
    assert.equal(res.body.mailer.configured, true);
  });

  it('POST /api/contact validates inputs and rejects invalid payloads', async () => {
    const app = buildTestApp();
    const res = await requestJson(app, 'POST', '/api/contact', {
      name: 'A',
      email: 'not-an-email',
      message: 'Hi',
    });
    assert.equal(res.status, 400);
    assert.equal(res.body.success, false);
    assert.ok(Array.isArray(res.body.errors));
    assert.equal(storedContacts.length, 0);
  });

  it('POST /api/contact sanitizes input, saves to MongoDB, and sends email', async () => {
    const app = buildTestApp();
    const res = await requestJson(app, 'POST', '/api/contact', {
      name: '  <Jane Doe>  ',
      email: 'JANE@Example.COM',
      subject: '',
      message: 'Interested in discussing a <script>full-stack</script> role.',
    });

    assert.equal(res.status, 201);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.emailSent, true);
    assert.equal(storedContacts.length, 1);
    assert.equal(storedContacts[0].name, 'Jane Doe');
    assert.equal(storedContacts[0].email, 'jane@example.com');
    assert.equal(storedContacts[0].subject, 'General Portfolio Inquiry');
    assert.ok(!storedContacts[0].message.includes('<'));
    assert.equal(sentContactMails.length, 1);
  });

  it('POST /api/contact returns 201 with emailSent=false if Nodemailer throws', async () => {
    const app = buildTestApp({
      sendContactNotification: async () => {
        throw new Error('SMTP auth error');
      },
    });
    const res = await requestJson(app, 'POST', '/api/contact', {
      name: 'Rahul Sharma',
      email: 'rahul@example.com',
      subject: 'Collaboration',
      message: 'Would love to collaborate on a React project.',
    });
    assert.equal(res.status, 201);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.emailSent, false);
    assert.equal(storedContacts.length, 1);
  });

  it('POST /api/contact returns 503 when MongoDB is disconnected', async () => {
    const app = buildTestApp({ isDatabaseConnected: () => false });
    const res = await requestJson(app, 'POST', '/api/contact', {
      name: 'Priya Nair',
      email: 'priya@example.com',
      subject: 'Question',
      message: 'Checking availability for a project.',
    });
    assert.equal(res.status, 503);
    assert.equal(res.body.success, false);
  });

  it('POST /api/hire validates recruiter enquiry fields', async () => {
    const app = buildTestApp();
    const res = await requestJson(app, 'POST', '/api/hire', {
      recruiterName: 'Bob',
      companyName: '',
      email: 'bad-email',
      jobRole: '',
      message: 'ok',
    });
    assert.equal(res.status, 400);
    assert.equal(res.body.success, false);
    assert.equal(storedHires.length, 0);
  });

  it('POST /api/hire saves hiring enquiry to MongoDB and sends notification', async () => {
    const app = buildTestApp();
    const res = await requestJson(app, 'POST', '/api/hire', {
      recruiterName: 'Arjun Menon',
      companyName: 'TechNova Systems',
      email: 'arjun.menon@technova.io',
      jobRole: 'Full-Stack Developer',
      message: 'We have an opening for a React and Node.js developer on our team.',
    });

    assert.equal(res.status, 201);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.emailSent, true);
    assert.equal(storedHires.length, 1);
    assert.equal(storedHires[0].companyName, 'TechNova Systems');
    assert.equal(storedHires[0].jobRole, 'Full-Stack Developer');
    assert.equal(sentHireMails.length, 1);
  });

  it('enforces rate limiting on submission routes', async () => {
    const tightLimiter = createFormRateLimiter({ windowMs: 60_000, max: 2 });
    const app = buildTestApp({ formLimiter: tightLimiter });

    const payload = {
      name: 'Test User',
      email: 'test@example.com',
      subject: 'Ping',
      message: 'Testing rate limiter behavior cleanly.',
    };
    const r1 = await requestJson(app, 'POST', '/api/contact', payload);
    const r2 = await requestJson(app, 'POST', '/api/contact', payload);
    const r3 = await requestJson(app, 'POST', '/api/contact', payload);

    assert.equal(r1.status, 201);
    assert.equal(r2.status, 201);
    assert.equal(r3.status, 429);
    assert.equal(r3.body.success, false);
  });

  it('handles 404 routes and malformed JSON cleanly', async () => {
    const app = buildTestApp();
    const notFound = await requestJson(app, 'GET', '/api/unknown');
    assert.equal(notFound.status, 404);
    assert.equal(notFound.body.success, false);

    const badJson = await requestRaw(app, 'POST', '/api/contact', '{"broken":');
    assert.equal(badJson.status, 400);
    assert.equal(badJson.body.success, false);
  });
});
