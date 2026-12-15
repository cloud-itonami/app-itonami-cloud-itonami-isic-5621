export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5621" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-562-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.eventcateringops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5621" as const;
export const ONTOLOGY_DISPLAY_NAME = "Event Catering Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for event-catering operations coordination covering order lifecycle, event scheduling, supply-chain management, food-safety oversight, and governor-mediated decision workflows under" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/event-catering-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CateringOrderRecord": "entityId",
  "CateringEventSchedule": "entityId",
  "SupplyOrder": "entityId",
  "FoodSafetyConcern": "entityId",
  "GovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-catering-order-record": {
    "objectType": "CateringOrderRecord",
    "primaryKey": "entityId"
  },
  "schedule-catering-event": {
    "objectType": "CateringEventSchedule",
    "primaryKey": "entityId"
  },
  "coordinate-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "flag-food-safety-concern": {
    "objectType": "FoodSafetyConcern",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
