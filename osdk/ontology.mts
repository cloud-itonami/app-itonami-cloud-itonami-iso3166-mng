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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-mng under ADR-2608130100 and ADR-0093.",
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

export const objMongoliaLegalEntity = defineObject({
  apiName: "MongoliaLegalEntity",
  displayName: "Mongolian Legal Entity",
  pluralDisplayName: "Mongolian Legal Entitys",
  description: "A limited liability company (LLC) or other legal form registered with the General Authority for State Registration (GASR / Burtgel), representing the domestic entity side of a mark",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    legalNameLatin: str(),
    registrationDate: ts(),
    registrationStatus: str(),
    authorizedCapitalMnt: dbl(),
    isForeignOwned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objForeignInvestmentScreening = defineObject({
  apiName: "ForeignInvestmentScreening",
  displayName: "Foreign Investment Screening Record",
  pluralDisplayName: "Foreign Investment Screening Records",
  description: "A screening record triggered when a foreign-state-owned investor seeks to hold 33%+ of a Mongolian entity in mining, banking and finance, or publication/media/communication sectors",
  primaryKeyPropertyApiName: "screeningId",
  titlePropertyApiName: "screeningId",
  implementsInterfaces: interfaceMapping,
  properties: {
    screeningId: str(),
    investorJurisdiction: str(),
    foreignStateOwnershipPct: dbl(),
    targetOwnershipPct: dbl(),
    screeningTriggerSector: str(),
    medPermissionRequired: bool(),
    screeningDecisionDate: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMongoliaStatuteProvision = defineObject({
  apiName: "MongoliaStatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A discrete, citable provision from Mongolian statute (e.g., Investment Law 2013, SEFIL 2012 legacy references) used to ground compliance rules and permit gates.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    statuteName: str(),
    articleNumber: str(),
    provisionTextEn: str(),
    provisionTextMn: str(),
    effectiveDate: ts(),
    isSuperseded: bool(),
    screeningId: str(),
    permitId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A defined phase in the Mongolia market-entry workflow (e.g., name reservation, GASR registration, sectoral licensing, tax registration), modeled from the phase.cljk state machine.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    phaseOrder: int(),
    estimatedDurationDays: int(),
    isMandatory: bool(),
    prerequisitePhaseIds: str(),
    phaseStatus: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMongoliaPermitRecord = defineObject({
  apiName: "MongoliaPermitRecord",
  displayName: "Permit Record",
  pluralDisplayName: "Permit Records",
  description: "An issued or pending permit, license, or permission granted by a Mongolian regulatory authority (MED, GASR, or sectoral regulator) as part of a market-entry filing.",
  primaryKeyPropertyApiName: "permitId",
  titlePropertyApiName: "permitId",
  implementsInterfaces: interfaceMapping,
  properties: {
    permitId: str(),
    issuingAuthority: str(),
    permitType: str(),
    issueDate: ts(),
    expiryDate: ts(),
    permitStatus: str(),
    linkedStatuteProvisionId: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMongoliaComplianceAuditEntry = defineObject({
  apiName: "MongoliaComplianceAuditEntry",
  displayName: "Compliance Audit Entry",
  pluralDisplayName: "Compliance Audit Entrys",
  description: "An immutable audit-ledger entry recording a compliance-relevant event (filing submission, permit issuance, screening decision) for traceability under the audit-ledger technology re",
  primaryKeyPropertyApiName: "auditEntryId",
  titlePropertyApiName: "auditEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditEntryId: str(),
    eventTimestamp: ts(),
    eventType: str(),
    actorId: str(),
    relatedEntityId: str(),
    auditHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityHasScreening = defineLink({
  apiName: "entityHasScreening",
  one: {
    object: objMongoliaLegalEntity,
    metadata: {
      apiName: "screeningRecords",
      displayName: "screeningRecords",
      pluralDisplayName: "screeningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForeignInvestmentScreening,
    metadata: {
      apiName: "subjectEntity",
      displayName: "subjectEntity",
      pluralDisplayName: "subjectEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScreeningRequiresProvision = defineLink({
  apiName: "screeningRequiresProvision",
  one: {
    object: objForeignInvestmentScreening,
    metadata: {
      apiName: "applicableProvisions",
      displayName: "applicableProvisions",
      pluralDisplayName: "applicableProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMongoliaStatuteProvision,
    metadata: {
      apiName: "screeningRecord",
      displayName: "screeningRecord",
      pluralDisplayName: "screeningRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "screeningId",
});

export const linkEntityCompletesPhase = defineLink({
  apiName: "entityCompletesPhase",
  one: {
    object: objMongoliaLegalEntity,
    metadata: {
      apiName: "phaseCompletions",
      displayName: "phaseCompletions",
      pluralDisplayName: "phaseCompletions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "phaseDefinition",
      displayName: "phaseDefinition",
      pluralDisplayName: "phaseDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseYieldsPermit = defineLink({
  apiName: "phaseYieldsPermit",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "resultingPermits",
      displayName: "resultingPermits",
      pluralDisplayName: "resultingPermits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMongoliaPermitRecord,
    metadata: {
      apiName: "sourcePhase",
      displayName: "sourcePhase",
      pluralDisplayName: "sourcePhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkPermitAuthorizedByProvision = defineLink({
  apiName: "permitAuthorizedByProvision",
  one: {
    object: objMongoliaPermitRecord,
    metadata: {
      apiName: "authorizingProvisions",
      displayName: "authorizingProvisions",
      pluralDisplayName: "authorizingProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMongoliaStatuteProvision,
    metadata: {
      apiName: "permitRecord",
      displayName: "permitRecord",
      pluralDisplayName: "permitRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "permitId",
});

export const actionRegisterLegalEntity = defineCreateObjectAction({
  objectType: objMongoliaLegalEntity,
  apiName: "register-legal-entity",
  displayName: "Register Legal Entity",
  description: "Initiate a new legal-entity registration filing with GASR, creating the entity record and triggering the initial market-entry phase sequence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    legalNameLatin: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateForeignScreening = defineCreateObjectAction({
  objectType: objForeignInvestmentScreening,
  apiName: "initiate-foreign-screening",
  displayName: "Initiate Foreign Investment Screening",
  description: "Open a foreign-investment screening case when a foreign-state-owned investor intends to acquire 33%+ of a Mongolian entity in a screened sector.",
  status: "active",
  parameterConfiguration: {
    screeningId: reqStr(),
    investorJurisdiction: reqStr(),
    foreignStateOwnershipPct: reqDbl(),
    targetOwnershipPct: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transition a market-entry phase from in-progress to completed, validating prerequisite phases and emitting an audit entry.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    estimatedDurationDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssuePermit = defineCreateObjectAction({
  objectType: objMongoliaPermitRecord,
  apiName: "issue-permit",
  displayName: "Issue Permit",
  description: "Record the issuance of a permit or license by a regulatory authority, linking it to the authorizing statute provision and the originating phase.",
  status: "active",
  parameterConfiguration: {
    permitId: reqStr(),
    issuingAuthority: reqStr(),
    permitType: reqStr(),
    issueDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objMongoliaComplianceAuditEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Append an immutable audit-ledger entry capturing a compliance-relevant event for traceability and governance review.",
  status: "active",
  parameterConfiguration: {
    auditEntryId: reqStr(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
