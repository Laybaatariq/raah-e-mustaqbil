import 'dotenv/config';
import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';

const TEST_URI = process.env.MONGODB_TEST_URI;
const EMAIL = `career-test-${Date.now()}@example.com`;
const PASSWORD = 'test12345';

describe(
  'career API (integration)',
  { skip: !TEST_URI && 'MONGODB_TEST_URI is not set. See .env.test in the setup notes.' },
  () => {
    let server;
    let base;
    let token;
    let userId;
    let closeDB;
    let User;
    let StudentProfile;

    const call = async (method, path, body, { auth = true } = {}) => {
      const headers = { 'Content-Type': 'application/json' };
      if (auth && token) headers.Authorization = `Bearer ${token}`;
      const res = await fetch(base + path, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined,
      });
      const text = await res.text();
      return { status: res.status, body: text ? JSON.parse(text) : null };
    };

    const SAMPLE_LEVELS = [
      { name: 'Python & Programming Fundamentals', level: 85 },
      { name: 'SQL & Database Design', level: 75 },
      { name: 'Git & Collaborative Version Control', level: 80 },
      { name: 'React & Component Architecture', level: 45 },
      { name: 'Data Structures & Algorithms', level: 40 },
      { name: 'System Design & Architecture', level: 25 },
    ];

    before(async () => {
      if (!TEST_URI.includes('test')) {
        throw new Error('MONGODB_TEST_URI must point to a test database (its name must contain "test").');
      }

      // Set everything BEFORE importing the app, because env.js reads process.env on import.
      process.env.MONGODB_URI = TEST_URI;
      process.env.NODE_ENV = 'test';
      process.env.GEMINI_API_KEY = ''; // rules-only for deterministic results
      process.env.JWT_ACCESS_SECRET ||= 'a'.repeat(40);
      process.env.JWT_REFRESH_SECRET ||= 'b'.repeat(40);

      const { default: app } = await import('../src/app.js');
      const db = await import('../src/config/db.js');
      const models = await import('../src/models/User.js');
      const profiles = await import('../src/models/StudentProfile.js');
      const { seedCareers } = await import('../src/seed/seedCareers.js');

      closeDB = db.disconnectDB;
      User = models.User;
      StudentProfile = profiles.StudentProfile;

      await db.connectDB();
      await seedCareers();

      server = app.listen(0);
      base = `http://127.0.0.1:${server.address().port}`;

      const reg = await call('POST', '/api/auth/register', { name: 'Career Tester', email: EMAIL, password: PASSWORD }, { auth: false });
      assert.equal(reg.status, 201, JSON.stringify(reg.body));

      const login = await call('POST', '/api/auth/login', { email: EMAIL, password: PASSWORD }, { auth: false });
      assert.equal(login.status, 200, JSON.stringify(login.body));
      token = login.body.accessToken;
      userId = login.body.user.id;
    });

    after(async () => {
      if (server) server.close();
      if (userId) {
        await User.deleteOne({ _id: userId });
        await StudentProfile.deleteOne({ user: userId });
      }
      if (closeDB) await closeDB();
    });

    // ---- Questions ----

    test('questions endpoint returns the five interview questions', async () => {
      const res = await call('GET', '/api/student/recommendations/career/questions');
      assert.equal(res.status, 200);
      assert.deepEqual(
        res.body.questions.map((q) => q.id),
        ['subjects', 'results', 'work', 'outside', 'future']
      );
    });

    // ---- Auth guard ----

    test('recommendation without a token returns 401', async () => {
      const res = await call('POST', '/api/student/recommendations/career', {}, { auth: false });
      assert.equal(res.status, 401);
    });

    // ---- Career recommendation ----

    test('tech answers return a result with top, 4 alternatives and rule-based text', async () => {
      const res = await call('POST', '/api/student/recommendations/career', {
        subjects: ['Mathematics', 'Computer Science'],
        results: 'Excellent (85%+)',
        work: 'Building and creating things',
        outside: ['Coding & technology'],
        future: 'Working abroad with global opportunities',
      });
      assert.equal(res.status, 200);
      assert.equal(res.body.source, 'live');
      assert.ok(res.body.top, 'top career present');
      assert.equal(res.body.alternatives.length, 4);
      assert.equal(res.body.aiExplained, false, 'no Gemini key in tests');
      assert.equal(res.body.top.explainedBy, 'rules');
      assert.ok(Array.isArray(res.body.top.why) && res.body.top.why.length > 0);
    });

    test('empty answers still return a result, without crashing', async () => {
      const res = await call('POST', '/api/student/recommendations/career', {});
      assert.equal(res.status, 200);
      assert.equal(res.body.alternatives.length, 4);
    });

    test('unknown subjects add no bonus and do not crash', async () => {
      const res = await call('POST', '/api/student/recommendations/career', {
        subjects: ['English', 'Gardening'],
      });
      assert.equal(res.status, 200);
    });

    test('subjects sent as a string instead of an array returns 400', async () => {
      const res = await call('POST', '/api/student/recommendations/career', { subjects: 'Mathematics' });
      assert.equal(res.status, 400);
      assert.ok(res.body.error);
    });

    // ---- Skill gap ----

    test('skill gap for an unknown career returns 404', async () => {
      const res = await call('GET', '/api/student/recommendations/skill-gap?career=nope');
      assert.equal(res.status, 404);
      assert.equal(res.body.error, 'Career not found.');
    });

    test('skill gap for a career without requirements returns 404', async () => {
      const res = await call('GET', '/api/student/recommendations/skill-gap?career=doctor');
      assert.equal(res.status, 404);
      assert.match(res.body.error, /not available/i);
    });

    test('saving skill levels updates readiness to 68 with the right strengths', async () => {
      const put = await call('PUT', '/api/student/profile', { skillLevels: SAMPLE_LEVELS });
      assert.equal(put.status, 200);

      const res = await call('GET', '/api/student/recommendations/skill-gap?career=software-engineer');
      assert.equal(res.status, 200);
      assert.equal(res.body.readiness, 68);
      assert.equal(res.body.haveSkills.length, 3);
      assert.equal(res.body.developSkills[0].name, 'System Design & Architecture');
    });

    test('a skill level above 100 is rejected with 400', async () => {
      const res = await call('PUT', '/api/student/profile', {
        skillLevels: [{ name: 'Python', level: 150 }],
      });
      assert.equal(res.status, 400);
    });

    test('data-scientist skill gap returns its five benchmarks', async () => {
      const res = await call('GET', '/api/student/recommendations/skill-gap?career=data-scientist');
      assert.equal(res.status, 200);
      assert.equal(res.body.haveSkills.length + res.body.developSkills.length, 5);
    });
  }
);