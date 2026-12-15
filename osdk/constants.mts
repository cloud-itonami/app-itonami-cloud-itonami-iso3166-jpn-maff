export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-maff" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mafffoodsafetycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166JpnMaff" as const;
export const ONTOLOGY_DISPLAY_NAME = "MAFF Food-Safety & JAS-Certification Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating MAFF-administered food-safety classification, JAS certification, and public-sector food procurement compliance for operators supplying agricultural, forestry, or food products" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/maff-food-safety-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorEntity": "entityId",
  "FoodSafetyClassification": "classificationId",
  "JasCertificationRecord": "certificationId",
  "PublicProcurementContract": "contractId",
  "ComplianceGovernorRecord": "governorId",
  "RegulatoryRequirement": "requirementId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-entity": {
    "objectType": "OperatorEntity",
    "primaryKey": "entityId"
  },
  "classify-food-safety-category": {
    "objectType": "FoodSafetyClassification",
    "primaryKey": "classificationId"
  },
  "update-jas-certification-status": {
    "objectType": "JasCertificationRecord",
    "primaryKey": "certificationId"
  },
  "activate-procurement-contract": {
    "objectType": "PublicProcurementContract",
    "primaryKey": "contractId"
  },
  "assign-compliance-governor": {
    "objectType": "ComplianceGovernorRecord",
    "primaryKey": "governorId"
  },
  "enforce-regulatory-requirement": {
    "objectType": "RegulatoryRequirement",
    "primaryKey": "requirementId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
