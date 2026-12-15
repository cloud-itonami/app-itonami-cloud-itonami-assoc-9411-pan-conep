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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-9411-pan-conep under ADR-2608130100 and ADR-0093.",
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

export const objConepRuleCatalogEntry = defineObject({
  apiName: "ConepRuleCatalogEntry",
  displayName: "CONEP Rule Catalog Entry",
  pluralDisplayName: "CONEP Rule Catalog Entrys",
  description: "A single self-regulatory rule or norm published by CoNEP, indexed by ISIC 9411 activity code and cataloged for compliance transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    isicCode: str(),
    effectiveDate: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConepMemberOrganization = defineObject({
  apiName: "ConepMemberOrganization",
  displayName: "CONEP Member Organization",
  pluralDisplayName: "CONEP Member Organizations",
  description: "A business, employer, or professional membership organization registered as a member of CoNEP under ISIC 9411.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    organizationName: str(),
    membershipTier: str(),
    registrationDate: ts(),
    sectorClassification: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConepComplianceObligation = defineObject({
  apiName: "ConepComplianceObligation",
  displayName: "CONEP Compliance Obligation",
  pluralDisplayName: "CONEP Compliance Obligations",
  description: "A specific compliance obligation derived from one or more CoNEP rules, mapped to a member organization for tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationCode: str(),
    obligationDescription: str(),
    deadlineDays: int(),
    penaltyAmount: dbl(),
    isEnforced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConepAuditLedgerRecord = defineObject({
  apiName: "ConepAuditLedgerRecord",
  displayName: "CONEP Audit Ledger Record",
  pluralDisplayName: "CONEP Audit Ledger Records",
  description: "An immutable audit trail entry recording a compliance verification event against a CoNEP rule.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditTimestamp: ts(),
    auditResult: str(),
    auditorReference: str(),
    evidenceHash: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConepFederationLink = defineObject({
  apiName: "ConepFederationLink",
  displayName: "CONEP Federation Link",
  pluralDisplayName: "CONEP Federation Links",
  description: "A cross-referencing record linking CoNEP catalog entries to sibling national association catalogs (e.g., Portugal CIP, Poland Lewiatan) within the cloud-itonami compliance-fact fed",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceCatalog: str(),
    targetCatalog: str(),
    linkType: str(),
    linkDate: ts(),
    isCrossReferenced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleAppliesToObligation = defineLink({
  apiName: "ruleAppliesToObligation",
  one: {
    object: objConepRuleCatalogEntry,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConepComplianceObligation,
    metadata: {
      apiName: "sourceRule",
      displayName: "sourceRule",
      pluralDisplayName: "sourceRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObligationAssignedToMember = defineLink({
  apiName: "obligationAssignedToMember",
  one: {
    object: objConepComplianceObligation,
    metadata: {
      apiName: "memberOrganizations",
      displayName: "memberOrganizations",
      pluralDisplayName: "memberOrganizations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConepMemberOrganization,
    metadata: {
      apiName: "obligation",
      displayName: "obligation",
      pluralDisplayName: "obligation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditVerifiesObligation = defineLink({
  apiName: "auditVerifiesObligation",
  one: {
    object: objConepAuditLedgerRecord,
    metadata: {
      apiName: "auditedObligations",
      displayName: "auditedObligations",
      pluralDisplayName: "auditedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConepComplianceObligation,
    metadata: {
      apiName: "auditRecord",
      displayName: "auditRecord",
      pluralDisplayName: "auditRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFederationLinksCatalogEntry = defineLink({
  apiName: "federationLinksCatalogEntry",
  one: {
    object: objConepFederationLink,
    metadata: {
      apiName: "linkedEntries",
      displayName: "linkedEntries",
      pluralDisplayName: "linkedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConepRuleCatalogEntry,
    metadata: {
      apiName: "federationLink",
      displayName: "federationLink",
      pluralDisplayName: "federationLink",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberSubjectToRule = defineLink({
  apiName: "memberSubjectToRule",
  one: {
    object: objConepMemberOrganization,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConepRuleCatalogEntry,
    metadata: {
      apiName: "memberOrganization",
      displayName: "memberOrganization",
      pluralDisplayName: "memberOrganization",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCatalogRuleEntry = defineCreateObjectAction({
  objectType: objConepRuleCatalogEntry,
  apiName: "catalog-rule-entry",
  displayName: "Catalog Rule Entry",
  description: "Register a new self-regulatory rule from CoNEP into the read-only reference catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyComplianceObligation = defineCreateObjectAction({
  objectType: objConepComplianceObligation,
  apiName: "verify-compliance-obligation",
  displayName: "Verify Compliance Obligation",
  description: "Record a compliance verification outcome against an obligation linked to a member organization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationCode: reqStr(),
    obligationDescription: reqStr(),
    deadlineDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedger = defineCreateObjectAction({
  objectType: objConepAuditLedgerRecord,
  apiName: "append-audit-ledger",
  displayName: "Append Audit Ledger",
  description: "Append an immutable audit trail entry for a compliance verification event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditTimestamp: reqTs(),
    auditResult: reqStr(),
    auditorReference: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEstablishFederationLink = defineCreateObjectAction({
  objectType: objConepFederationLink,
  apiName: "establish-federation-link",
  displayName: "Establish Federation Link",
  description: "Create a cross-reference link between CoNEP catalog entries and a sibling national association catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceCatalog: reqStr(),
    targetCatalog: reqStr(),
    linkType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMemberOrganization = defineCreateObjectAction({
  objectType: objConepMemberOrganization,
  apiName: "register-member-organization",
  displayName: "Register Member Organization",
  description: "Add a new business or professional membership organization to the CoNEP member registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    organizationName: reqStr(),
    membershipTier: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
