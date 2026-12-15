import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enforceRegulatoryRequirement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    classificationId: {
      displayName: 'ClassificationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enforcementDate: {
      displayName: 'EnforcementDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isMandatory: {
      displayName: 'IsMandatory';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    legalBasis: {
      displayName: 'LegalBasis';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requirementId: {
      displayName: 'RequirementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requirementText: {
      displayName: 'RequirementText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark a regulatory requirement as enforced and trigger compliance verification against linked classifications.
   */
  export interface Params {
    readonly classificationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcementDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMandatory?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly legalBasis: ActionParam.PrimitiveType<'string'>;

    readonly requirementId: ActionParam.PrimitiveType<'string'>;

    readonly requirementText: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a regulatory requirement as enforced and trigger compliance verification against linked classifications.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enforceRegulatoryRequirement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enforceRegulatoryRequirement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a regulatory requirement as enforced and trigger compliance verification against linked classifications.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [classificationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} enforcementDate
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMandatory]
 * @param {ActionParam.PrimitiveType<"string">} legalBasis
 * @param {ActionParam.PrimitiveType<"string">} requirementId
 * @param {ActionParam.PrimitiveType<"string">} requirementText
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enforceRegulatoryRequirement extends ActionDefinition<enforceRegulatoryRequirement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enforceRegulatoryRequirement';
    description: 'Mark a regulatory requirement as enforced and trigger compliance verification against linked classifications.';
    displayName: 'Enforce Regulatory Requirement';
    modifiedEntities: {
      RegulatoryRequirement: {
        created: true;
        modified: false;
      };
    };
    parameters: enforceRegulatoryRequirement.ParamsDefinition;
    rid: 'ri.action.enforce-regulatory-requirement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enforce-regulatory-requirement';

    signatures: enforceRegulatoryRequirement.Signatures;
  };
  apiName: 'enforceRegulatoryRequirement';
  type: 'action';
  unsanitizedApiName: 'enforce-regulatory-requirement';
  osdkMetadata: typeof $osdkMetadata;
}

export const enforceRegulatoryRequirement: enforceRegulatoryRequirement = {
  apiName: 'enforceRegulatoryRequirement',
  type: 'action',
  unsanitizedApiName: 'enforce-regulatory-requirement',
  osdkMetadata: $osdkMetadata,
};
