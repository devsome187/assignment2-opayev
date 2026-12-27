const contactsModel = require('../models/contacts.model');

function getInfo(req, res) {
  res.json({
    data: {
      resource: 'contacts',
      version: '1.0.0'
    }
  });
}

async function getAll(req, res) {
  const { group } = req.query;
  const contacts = await contactsModel.getAll(group);
  res.json({
    count: contacts.length,
    data: contacts
  });
}

async function getById(req, res) {
  const contact = await contactsModel.getById(req.params.id);
  if (!contact) {
    return res.status(404).json({
      error: {
        status: 404,
        message: 'Contact not found',
        requestId: req.id
      }
    });
  }
  res.json({ data: contact });
}

async function create(req, res) {
  const contact = await contactsModel.create(req.body);
  res
    .status(201)
    .location(`/api/contacts/${contact.id}`)
    .json({ data: contact });
}

async function update(req, res) {
  const contact = await contactsModel.update(req.params.id, req.body, false);
  if (!contact) {
    return res.status(404).json({
      error: {
        status: 404,
        message: 'Contact not found',
        requestId: req.id
      }
    });
  }
  res.json({ data: contact });
}

async function partialUpdate(req, res) {
  const contact = await contactsModel.update(req.params.id, req.body, true);
  if (!contact) {
    return res.status(404).json({
      error: {
        status: 404,
        message: 'Contact not found',
        requestId: req.id
      }
    });
  }
  res.json({ data: contact });
}

async function remove(req, res) {
  const removed = await contactsModel.remove(req.params.id);
  if (!removed) {
    return res.status(404).json({
      error: {
        status: 404,
        message: 'Contact not found',
        requestId: req.id
      }
    });
  }
  res.status(204).end();
}

module.exports = {
  getInfo,
  getAll,
  getById,
  create,
  update,
  partialUpdate,
  remove
};