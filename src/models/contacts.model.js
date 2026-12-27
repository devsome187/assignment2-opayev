const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');

const DATA_FILE = path.join(__dirname, '..', '..', 'data', 'contacts.json');
const ALLOWED_GROUPS = ['family', 'friends', 'work'];

async function readAll() {
  const raw = await fs.readFile(DATA_FILE, 'utf8');
  return JSON.parse(raw);
}

async function writeAll(contacts) {
  await fs.writeFile(DATA_FILE, JSON.stringify(contacts, null, 2), 'utf8');
}

function validate(data, isPatch = false) {
  const errors = [];

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { errors: ['Request body must be a JSON object'], value: {} };
  }

  const value = {};

  const hasName = data.name !== undefined;
  const hasEmail = data.email !== undefined;
  const hasPhone = data.phone !== undefined;
  const hasGroup = data.group !== undefined;

  if (!isPatch) {
    if (!hasName) errors.push('name is required');
    if (!hasEmail) errors.push('email is required');
  }

  if (hasName) {
    if (typeof data.name !== 'string' || data.name.trim() === '') {
      errors.push('name must be a non-empty string');
    } else {
      value.name = data.name.trim();
    }
  }

  if (hasEmail) {
    if (typeof data.email !== 'string' || !data.email.includes('@')) {
      errors.push('email must be a string containing @');
    } else {
      value.email = data.email.trim();
    }
  }

  if (hasPhone) {
    if (typeof data.phone !== 'string') {
      errors.push('phone must be a string');
    } else {
      value.phone = data.phone;
    }
  }

  if (hasGroup) {
    if (!ALLOWED_GROUPS.includes(data.group)) {
      errors.push(`group must be one of: ${ALLOWED_GROUPS.join(', ')}`);
    } else {
      value.group = data.group;
    }
  }

  return { errors, value };
}

async function getAll(group) {
  const contacts = await readAll();
  if (group) {
    return contacts.filter((c) => c.group === group);
  }
  return contacts;
}

async function getById(id) {
  const contacts = await readAll();
  return contacts.find((c) => c.id === id) || null;
}

async function create(data) {
  const contacts = await readAll();
  const now = new Date().toISOString();
  const contact = {
    id: crypto.randomUUID(),
    name: data.name,
    email: data.email,
    ...(data.phone !== undefined ? { phone: data.phone } : {}),
    ...(data.group !== undefined ? { group: data.group } : {}),
    createdAt: now,
    updatedAt: now
  };
  contacts.push(contact);
  await writeAll(contacts);
  return contact;
}

async function update(id, data, isPatch = false) {
  const contacts = await readAll();
  const index = contacts.findIndex((c) => c.id === id);
  if (index === -1) return null;

  const existing = contacts[index];
  const updated = {
    id: existing.id,
    name: isPatch && data.name === undefined ? existing.name : data.name,
    email: isPatch && data.email === undefined ? existing.email : data.email,
    phone: data.phone !== undefined ? data.phone : existing.phone,
    group: data.group !== undefined ? data.group : existing.group,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString()
  };

  contacts[index] = updated;
  await writeAll(contacts);
  return updated;
}

async function remove(id) {
  const contacts = await readAll();
  const index = contacts.findIndex((c) => c.id === id);
  if (index === -1) return false;

  contacts.splice(index, 1);
  await writeAll(contacts);
  return true;
}

module.exports = { validate, getAll, getById, create, update, remove };