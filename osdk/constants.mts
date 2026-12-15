export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-pan-conep" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.panconepindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411PanCo" as const;
export const ONTOLOGY_DISPLAY_NAME = "CONEP Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "A read-only reference ontology cataloging the national industry self-regulatory rules, membership standards, and compliance obligations published by CoNEP (Consejo Nacional de la Empresa Privada, Pana" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pan-conep-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ConepRuleCatalogEntry": "entityId",
  "ConepMemberOrganization": "entityId",
  "ConepComplianceObligation": "entityId",
  "ConepAuditLedgerRecord": "entityId",
  "ConepFederationLink": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "catalog-rule-entry": {
    "objectType": "ConepRuleCatalogEntry",
    "primaryKey": "entityId"
  },
  "verify-compliance-obligation": {
    "objectType": "ConepComplianceObligation",
    "primaryKey": "entityId"
  },
  "append-audit-ledger": {
    "objectType": "ConepAuditLedgerRecord",
    "primaryKey": "entityId"
  },
  "establish-federation-link": {
    "objectType": "ConepFederationLink",
    "primaryKey": "entityId"
  },
  "register-member-organization": {
    "objectType": "ConepMemberOrganization",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
