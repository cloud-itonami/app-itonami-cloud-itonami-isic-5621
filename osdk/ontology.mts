import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5621 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCateringOrderRecord = defineObject({
  apiName: "CateringOrderRecord",
  displayName: "Catering Order Record",
  pluralDisplayName: "Catering Order Records",
  description: "A registered and verified catering order for an event, serving as the authoritative record that the governor validates before any proposal is accepted.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    guestCount: int(),
    menuTier: str(),
    isVerified: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCateringEventSchedule = defineObject({
  apiName: "CateringEventSchedule",
  displayName: "Catering Event Schedule",
  pluralDisplayName: "Catering Event Schedules",
  description: "A scheduled catering event linked to a verified order, tracking timing, venue, and service-phase readiness.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventName: str(),
    venueAddress: str(),
    serviceStart: ts(),
    serviceEnd: ts(),
    phaseStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A procurement order for ingredients, equipment, or consumables tied to a catering event, tracked through the supply-chain coordination workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierName: str(),
    itemCategory: str(),
    quantity: int(),
    unitCost: dbl(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFoodSafetyConcern = defineObject({
  apiName: "FoodSafetyConcern",
  displayName: "Food Safety Concern",
  pluralDisplayName: "Food Safety Concerns",
  description: "A flagged food-safety issue associated with a catering event or order, subject to governor escalation and permanent scope-exclusion rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severityLevel: int(),
    isResolved: bool(),
    flaggedAt: ts(),
    allergenExclusionRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A structured decision record produced by the catering governor after evaluating a proposal through the advise-govern-decide pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    governorPhase: str(),
    trustScore: dbl(),
    decidedAt: ts(),
    isEscalationGate: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing a state transition or governance action within the catering operations pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorIdentity: str(),
    occurredAt: ts(),
    isImmutable: bool(),
    chainHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderHasEventSchedule = defineLink({
  apiName: "orderHasEventSchedule",
  one: {
    object: objCateringOrderRecord,
    metadata: {
      apiName: "eventSchedules",
      displayName: "eventSchedules",
      pluralDisplayName: "eventSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCateringEventSchedule,
    metadata: {
      apiName: "parentOrder",
      displayName: "parentOrder",
      pluralDisplayName: "parentOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEventRequiresSupplyOrder = defineLink({
  apiName: "eventRequiresSupplyOrder",
  one: {
    object: objCateringEventSchedule,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "parentEvent",
      displayName: "parentEvent",
      pluralDisplayName: "parentEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEventHasFoodSafetyConcern = defineLink({
  apiName: "eventHasFoodSafetyConcern",
  one: {
    object: objCateringEventSchedule,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFoodSafetyConcern,
    metadata: {
      apiName: "parentEvent",
      displayName: "parentEvent",
      pluralDisplayName: "parentEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionForOrder = defineLink({
  apiName: "governorDecisionForOrder",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedOrders",
      displayName: "governedOrders",
      pluralDisplayName: "governedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCateringOrderRecord,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerForDecision = defineLink({
  apiName: "auditLedgerForDecision",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "auditedDecision",
      displayName: "auditedDecision",
      pluralDisplayName: "auditedDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogCateringOrderRecord = defineCreateObjectAction({
  objectType: objCateringOrderRecord,
  apiName: "log-catering-order-record",
  displayName: "Log Catering Order Record",
  description: "Creates or updates a catering order record in the store, marking it as registered and verified for governor validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    guestCount: reqInt(),
    menuTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleCateringEvent = defineCreateObjectAction({
  objectType: objCateringEventSchedule,
  apiName: "schedule-catering-event",
  displayName: "Schedule Catering Event",
  description: "Schedules a catering event linked to a verified order, setting service times and initializing the phase status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventName: reqStr(),
    venueAddress: reqStr(),
    serviceStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "coordinate-supply-order",
  displayName: "Coordinate Supply Order",
  description: "Creates or updates a supply procurement order tied to a catering event, tracking fulfillment status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplierName: reqStr(),
    itemCategory: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagFoodSafetyConcern = defineCreateObjectAction({
  objectType: objFoodSafetyConcern,
  apiName: "flag-food-safety-concern",
  displayName: "Flag Food Safety Concern",
  description: "Flags a food-safety issue on an event or order, triggering governor escalation review under Wave 4 guardrails.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Records the outcome of a governor evaluation (commit, hold, or escalate) after the full proposal-advise-govern-decide pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    governorPhase: reqStr(),
    trustScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable, hash-chained entry to the audit ledger capturing a state transition or governance action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
