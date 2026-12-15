export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-mng" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mngmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Mng" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mongolia Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Mongolia's public-sector market-entry and procurement compliance surface, covering legal-entity registration, foreign-investment screening, and statute-driven permit workflows un" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mng-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MongoliaLegalEntity": "entityId",
  "ForeignInvestmentScreening": "screeningId",
  "MongoliaStatuteProvision": "provisionId",
  "MarketEntryPhase": "phaseId",
  "MongoliaPermitRecord": "permitId",
  "MongoliaComplianceAuditEntry": "auditEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-legal-entity": {
    "objectType": "MongoliaLegalEntity",
    "primaryKey": "entityId"
  },
  "initiate-foreign-screening": {
    "objectType": "ForeignInvestmentScreening",
    "primaryKey": "screeningId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "issue-permit": {
    "objectType": "MongoliaPermitRecord",
    "primaryKey": "permitId"
  },
  "record-audit-entry": {
    "objectType": "MongoliaComplianceAuditEntry",
    "primaryKey": "auditEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
