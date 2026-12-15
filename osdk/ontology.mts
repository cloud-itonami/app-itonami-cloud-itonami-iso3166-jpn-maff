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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-maff under ADR-2608130100 and ADR-0093.",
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

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Operator Entity",
  pluralDisplayName: "Operator Entitys",
  description: "An already-incorporated business entity that supplies food, agricultural, or forestry products/services under a MAFF-governed public-sector contract.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    corporateNumber: str(),
    registrationDate: ts(),
    isPublicProcurementEligible: bool(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFoodSafetyClassification = defineObject({
  apiName: "FoodSafetyClassification",
  displayName: "Food Safety Classification",
  pluralDisplayName: "Food Safety Classifications",
  description: "A MAFF-administered food-safety classification record determining the regulatory category and applicable requirements for a product or service.",
  primaryKeyPropertyApiName: "classificationId",
  titlePropertyApiName: "classificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    classificationId: str(),
    categoryCode: str(),
    riskLevel: int(),
    regulationEffectiveDate: ts(),
    isHazardAnalysisRequired: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJasCertificationRecord = defineObject({
  apiName: "JasCertificationRecord",
  displayName: "JAS Certification Record",
  pluralDisplayName: "JAS Certification Records",
  description: "A record tracking Japanese Agricultural Standard (JAS, 日本農林規格) certification status for an operator's products or processes.",
  primaryKeyPropertyApiName: "certificationId",
  titlePropertyApiName: "certificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    certificationId: str(),
    jasStandardCode: str(),
    certificationStatus: str(),
    issuedDate: ts(),
    expiryDate: ts(),
    auditorOrganization: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicProcurementContract = defineObject({
  apiName: "PublicProcurementContract",
  displayName: "Public Procurement Contract",
  pluralDisplayName: "Public Procurement Contracts",
  description: "A government food-service or institutional procurement contract under MAFF governance, such as school-meal or hospital food supply.",
  primaryKeyPropertyApiName: "contractId",
  titlePropertyApiName: "contractId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contractId: str(),
    procurementAgency: str(),
    contractValueYen: dbl(),
    contractStartDate: ts(),
    contractEndDate: ts(),
    isComplianceVerified: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernorRecord = defineObject({
  apiName: "ComplianceGovernorRecord",
  displayName: "Compliance Governor Record",
  pluralDisplayName: "Compliance Governor Records",
  description: "An independent Food-Safety Compliance Governor record overseeing regulatory navigation, audit trails, and compliance decisions for a given operator engagement.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorName: str(),
    engagementStartDate: ts(),
    engagementEndDate: ts(),
    auditLedgerEntries: int(),
    isEngagementActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryRequirement = defineObject({
  apiName: "RegulatoryRequirement",
  displayName: "Regulatory Requirement",
  pluralDisplayName: "Regulatory Requirements",
  description: "A specific MAFF regulatory requirement or labeling obligation that must be satisfied for a product category or procurement contract.",
  primaryKeyPropertyApiName: "requirementId",
  titlePropertyApiName: "requirementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requirementId: str(),
    requirementText: str(),
    legalBasis: str(),
    enforcementDate: ts(),
    isMandatory: bool(),
    classificationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorHasFoodSafetyClassification = defineLink({
  apiName: "operatorHasFoodSafetyClassification",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "foodSafetyClassifications",
      displayName: "foodSafetyClassifications",
      pluralDisplayName: "foodSafetyClassifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFoodSafetyClassification,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorHoldsJasCertification = defineLink({
  apiName: "operatorHoldsJasCertification",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "jasCertifications",
      displayName: "jasCertifications",
      pluralDisplayName: "jasCertifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJasCertificationRecord,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorSubjectToProcurementContract = defineLink({
  apiName: "operatorSubjectToProcurementContract",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "procurementContracts",
      displayName: "procurementContracts",
      pluralDisplayName: "procurementContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicProcurementContract,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorOverseesOperator = defineLink({
  apiName: "governorOverseesOperator",
  one: {
    object: objComplianceGovernorRecord,
    metadata: {
      apiName: "overseenOperators",
      displayName: "overseenOperators",
      pluralDisplayName: "overseenOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorEntity,
    metadata: {
      apiName: "governingRecord",
      displayName: "governingRecord",
      pluralDisplayName: "governingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkClassificationImposesRequirement = defineLink({
  apiName: "classificationImposesRequirement",
  one: {
    object: objFoodSafetyClassification,
    metadata: {
      apiName: "imposedRequirements",
      displayName: "imposedRequirements",
      pluralDisplayName: "imposedRequirements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryRequirement,
    metadata: {
      apiName: "classification",
      displayName: "classification",
      pluralDisplayName: "classification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "classificationId",
});

export const actionRegisterOperatorEntity = defineCreateObjectAction({
  objectType: objOperatorEntity,
  apiName: "register-operator-entity",
  displayName: "Register Operator Entity",
  description: "Register a new incorporated operator entity into the compliance ontology with corporate number and procurement eligibility assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    corporateNumber: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyFoodSafetyCategory = defineCreateObjectAction({
  objectType: objFoodSafetyClassification,
  apiName: "classify-food-safety-category",
  displayName: "Classify Food Safety Category",
  description: "Assign or update a MAFF food-safety classification record including risk level and HACCP requirement determination.",
  status: "active",
  parameterConfiguration: {
    classificationId: reqStr(),
    categoryCode: reqStr(),
    riskLevel: reqInt(),
    regulationEffectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateJasCertificationStatus = defineCreateObjectAction({
  objectType: objJasCertificationRecord,
  apiName: "update-jas-certification-status",
  displayName: "Update JAS Certification Status",
  description: "Update the status of a JAS certification record (e.g., mark as active, expired, or revoked) and record audit trail.",
  status: "active",
  parameterConfiguration: {
    certificationId: reqStr(),
    jasStandardCode: reqStr(),
    certificationStatus: reqStr(),
    issuedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateProcurementContract = defineCreateObjectAction({
  objectType: objPublicProcurementContract,
  apiName: "activate-procurement-contract",
  displayName: "Activate Procurement Contract",
  description: "Activate a public-sector food procurement contract and initiate compliance verification workflow.",
  status: "active",
  parameterConfiguration: {
    contractId: reqStr(),
    procurementAgency: reqStr(),
    contractValueYen: reqDbl(),
    contractStartDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignComplianceGovernor = defineCreateObjectAction({
  objectType: objComplianceGovernorRecord,
  apiName: "assign-compliance-governor",
  displayName: "Assign Compliance Governor",
  description: "Assign an independent Food-Safety Compliance Governor to an operator engagement with defined start and end dates.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governorName: reqStr(),
    engagementStartDate: reqTs(),
    engagementEndDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceRegulatoryRequirement = defineCreateObjectAction({
  objectType: objRegulatoryRequirement,
  apiName: "enforce-regulatory-requirement",
  displayName: "Enforce Regulatory Requirement",
  description: "Mark a regulatory requirement as enforced and trigger compliance verification against linked classifications.",
  status: "active",
  parameterConfiguration: {
    requirementId: reqStr(),
    requirementText: reqStr(),
    legalBasis: reqStr(),
    enforcementDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
