const data = require('./data');
const { LongScalar, JSONScalar } = require('./scalars');

const resolveByIds = (ids, lookup) =>
  ids == null ? null : ids.map(lookup).filter(Boolean);

// Actions of a node are spread across preActions, actions and postActions
function collectActionIds(node) {
  const groups = [node.preActions, node.actions, node.postActions];
  if (groups.every(group => group == null)) return null;
  return groups.flatMap(group => group || []);
}

const resolvers = {
  Long: LongScalar,
  JSON: JSONScalar,

  Query: {
    node: (_parent, { nodeId }) => data.getNodeById(nodeId),
  },

  NodeObject: {
    parentIds: node => node.parents ?? null,
    parents: node => resolveByIds(node.parents, data.getNodeByReference),
    triggerId: node => node.trigger ?? null,
    trigger: node => (node.trigger ? data.getTriggerById(node.trigger) : null),
    responseIds: node => node.responses ?? null,
    responses: node => resolveByIds(node.responses, data.getResponseById),
    actionIds: node => collectActionIds(node),
    actions: node => resolveByIds(collectActionIds(node), data.getActionById),
  },

  Action: {
    resourceTemplate: action =>
      action.resourceTemplateId ? data.getResourceTemplateById(action.resourceTemplateId) : null,
  },

  Trigger: {
    resourceTemplate: trigger =>
      trigger.resourceTemplateId ? data.getResourceTemplateById(trigger.resourceTemplateId) : null,
  },

  ResourceTemplate: {
    // Some templates only have updatedAt; createdAt is non-nullable in the schema
    createdAt: template => template.createdAt ?? template.updatedAt ?? null,
  },

  ResponseLocaleGroup: {
    // The JSON data stores this value under "localeGroup"
    localeGroupId: group => group.localeGroup ?? null,
  },
};

module.exports = resolvers;
