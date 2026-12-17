const fs = require('fs');
const path = require('path');

const load = name =>
  JSON.parse(fs.readFileSync(path.join(__dirname, '..', `${name}.json`), 'utf8'));

const nodes = load('node');
const triggers = load('trigger');
const actions = load('action');
const responses = load('response');
const resourceTemplates = load('resourceTemplate');

const indexBy = (items, key) => new Map(items.map(item => [item[key], item]));

const nodeById = indexBy(nodes, '_id');
// Node parents reference the parent node's compositeId, not its _id
const nodeByCompositeId = new Map(
  nodes.filter(node => node.compositeId).map(node => [node.compositeId, node])
);
const triggerById = indexBy(triggers, '_id');
const actionById = indexBy(actions, '_id');
const responseById = indexBy(responses, '_id');
const resourceTemplateById = indexBy(resourceTemplates, '_id');

module.exports = {
  getNodeById: id => nodeById.get(id) || null,
  getNodeByReference: ref => nodeByCompositeId.get(ref) || nodeById.get(ref) || null,
  getTriggerById: id => triggerById.get(id) || null,
  getActionById: id => actionById.get(id) || null,
  getResponseById: id => responseById.get(id) || null,
  getResourceTemplateById: id => resourceTemplateById.get(id) || null,
};
