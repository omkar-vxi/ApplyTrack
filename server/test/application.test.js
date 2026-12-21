import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createApp } from '../app.js';

const validId = '507f1f77bcf86cd799439011';
const secondId = '507f1f77bcf86cd799439012';

class MockQuery {
  constructor(value) {
    this.value = value;
  }

  sort() {
    return this;
  }

  limit() {
    return this;
  }

  lean() {
    return this;
  }

  then(resolve, reject) {
    return Promise.resolve(this.value).then(resolve, reject);
  }
}

function makeApplicationModel() {
  const records = new Map();
  let nextId = 1;
  const copy = (record) => (record ? structuredClone(record) : null);

  return {
    records,
    async create(fields) {
      const record = {
        _id: fields._id ?? validId,
        companyName: fields.companyName,
        jobRole: fields.jobRole,
        location: fields.location ?? '',
        jobType: fields.jobType ?? 'Full-time',
        status: fields.status ?? 'Applied',
        applicationDate: fields.applicationDate ?? new Date().toISOString(),
        interviewDate: fields.interviewDate ?? null,
        jobUrl: fields.jobUrl ?? '',
        notes: fields.notes ?? '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      if (records.has(record._id)) record._id = secondId + nextId++;
      records.set(record._id, record);
      return { ...copy(record), toObject: () => copy(record) };
    },
    find(filter = {}) {
      let found = [...records.values()].filter((record) => {
        if (filter.status && typeof filter.status === 'string') {
          if (record.status !== filter.status) return false;
        }
        if (filter.interviewDate?.$gte) {
          if (!record.interviewDate || new Date(record.interviewDate) < filter.interviewDate.$gte) return false;
        }
        if (filter.status?.$in && !filter.status.$in.includes(record.status)) return false;
        if (filter.$or) {
          const pattern = new RegExp(filter.$or[0].companyName.$regex, 'i');
          if (!pattern.test(record.companyName) && !pattern.test(record.jobRole)) return false;
        }
        return true;
      });
      return new MockQuery(found.map(copy));
    },
    countDocuments(filter = {}) {
      return Promise.resolve(
        [...records.values()].filter((record) =>
          filter.status ? record.status === filter.status : true,
        ).length,
      );
    },
    findById(id) {
      return new MockQuery(copy(records.get(id)));
    },
    findByIdAndUpdate(id, updates) {
      const record = records.get(id);
      if (record) {
        Object.assign(record, updates, { updatedAt: new Date().toISOString() });
      }
      return new MockQuery(copy(record));
    },
    findByIdAndDelete(id) {
      const record = records.get(id);
      records.delete(id);
      return new MockQuery(copy(record));
    },
  };
}

let server;
let baseUrl;
let model;

before(async () => {
  model = makeApplicationModel();
  server = createApp({ applicationModel: model }).listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

async function request(path, options) {
  return fetch(`${baseUrl}${path}`, options);
}

const json = (method, body) => ({
  method,
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify(body),
});

test('health endpoint remains available', async () => {
  const response = await request('/api/health');
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    success: true,
    message: 'API is healthy',
  });
});

test('creates an application and allowlists persisted fields', async () => {
  const response = await request(
    '/api/applications',
    json('POST', {
      companyName: 'Acme',
      jobRole: 'Software Engineer',
      notes: 'First application',
      isAdmin: true,
    }),
  );
  const payload = await response.json();
  assert.equal(response.status, 201);
  assert.equal(payload.data.companyName, 'Acme');
  assert.equal('isAdmin' in payload.data, false);
});

test('lists applications with search and status filters', async () => {
  const response = await request(
    '/api/applications?search=Acme&status=Applied&sortBy=applicationDate&sortOrder=desc',
  );
  const payload = await response.json();
  assert.equal(response.status, 200);
  assert.equal(payload.data.length, 1);
  assert.equal(payload.data[0].companyName, 'Acme');
});

test('returns statistics calculated from stored application records', async () => {
  const response = await request('/api/applications/stats');
  const payload = await response.json();
  assert.equal(response.status, 200);
  assert.equal(payload.data.total, 1);
  assert.equal(payload.data.statusCounts.Applied, 1);
  assert.deepEqual(payload.data.upcomingInterviews, []);
});

test('rejects missing required fields', async () => {
  const response = await request(
    '/api/applications',
    json('POST', { companyName: 'Acme' }),
  );
  assert.equal(response.status, 400);
});

test('rejects unsupported application statuses', async () => {
  const response = await request(
    '/api/applications',
    json('POST', {
      companyName: 'Acme',
      jobRole: 'Engineer',
      status: 'Hired',
    }),
  );
  assert.equal(response.status, 400);
});

test('rejects invalid MongoDB identifiers', async () => {
  const response = await request('/api/applications/not-an-id');
  assert.equal(response.status, 400);
});

test('retrieves an application by id', async () => {
  const response = await request(`/api/applications/${validId}`);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).data.jobRole, 'Software Engineer');
});

test('updates an application', async () => {
  const response = await request(
    `/api/applications/${validId}`,
    json('PUT', { status: 'Interview' }),
  );
  assert.equal(response.status, 200);
  assert.equal((await response.json()).data.status, 'Interview');
});

test('deletes an application', async () => {
  const response = await request(`/api/applications/${validId}`, { method: 'DELETE' });
  assert.equal(response.status, 200);
  assert.equal(model.records.has(validId), false);
});
