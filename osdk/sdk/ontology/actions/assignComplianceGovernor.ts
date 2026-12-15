import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignComplianceGovernor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditLedgerEntries: {
      displayName: 'AuditLedgerEntries';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    engagementEndDate: {
      displayName: 'EngagementEndDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    engagementStartDate: {
      displayName: 'EngagementStartDate';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorName: {
      displayName: 'GovernorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEngagementActive: {
      displayName: 'IsEngagementActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Assign an independent Food-Safety Compliance Governor to an operator engagement with defined start and end dates.
   */
  export interface Params {
    readonly auditLedgerEntries?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementEndDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly engagementStartDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly governorName: ActionParam.PrimitiveType<'string'>;

    readonly isEngagementActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign an independent Food-Safety Compliance Governor to an operator engagement with defined start and end dates.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignComplianceGovernor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignComplianceGovernor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign an independent Food-Safety Compliance Governor to an operator engagement with defined start and end dates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [auditLedgerEntries]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} engagementEndDate
 * @param {ActionParam.PrimitiveType<"timestamp">} engagementStartDate
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"string">} governorName
 * @param {ActionParam.PrimitiveType<"boolean">} [isEngagementActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignComplianceGovernor extends ActionDefinition<assignComplianceGovernor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignComplianceGovernor';
    description: 'Assign an independent Food-Safety Compliance Governor to an operator engagement with defined start and end dates.';
    displayName: 'Assign Compliance Governor';
    modifiedEntities: {
      ComplianceGovernorRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: assignComplianceGovernor.ParamsDefinition;
    rid: 'ri.action.assign-compliance-governor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-compliance-governor';

    signatures: assignComplianceGovernor.Signatures;
  };
  apiName: 'assignComplianceGovernor';
  type: 'action';
  unsanitizedApiName: 'assign-compliance-governor';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignComplianceGovernor: assignComplianceGovernor = {
  apiName: 'assignComplianceGovernor',
  type: 'action',
  unsanitizedApiName: 'assign-compliance-governor',
  osdkMetadata: $osdkMetadata,
};
