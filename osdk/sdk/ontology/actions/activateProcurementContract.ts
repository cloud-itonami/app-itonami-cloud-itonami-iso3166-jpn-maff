import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateProcurementContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contractEndDate: {
      displayName: 'ContractEndDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    contractId: {
      displayName: 'ContractId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractStartDate: {
      displayName: 'ContractStartDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    contractValueYen: {
      displayName: 'ContractValueYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isComplianceVerified: {
      displayName: 'IsComplianceVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    procurementAgency: {
      displayName: 'ProcurementAgency';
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
   * Activate a public-sector food procurement contract and initiate compliance verification workflow.
   */
  export interface Params {
    readonly contractEndDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly contractId: ActionParam.PrimitiveType<'string'>;

    readonly contractStartDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly contractValueYen: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplianceVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly procurementAgency: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activate a public-sector food procurement contract and initiate compliance verification workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateProcurementContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateProcurementContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activate a public-sector food procurement contract and initiate compliance verification workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [contractEndDate]
 * @param {ActionParam.PrimitiveType<"string">} contractId
 * @param {ActionParam.PrimitiveType<"timestamp">} contractStartDate
 * @param {ActionParam.PrimitiveType<"double">} contractValueYen
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplianceVerified]
 * @param {ActionParam.PrimitiveType<"string">} procurementAgency
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateProcurementContract extends ActionDefinition<activateProcurementContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateProcurementContract';
    description: 'Activate a public-sector food procurement contract and initiate compliance verification workflow.';
    displayName: 'Activate Procurement Contract';
    modifiedEntities: {
      PublicProcurementContract: {
        created: true;
        modified: false;
      };
    };
    parameters: activateProcurementContract.ParamsDefinition;
    rid: 'ri.action.activate-procurement-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-procurement-contract';

    signatures: activateProcurementContract.Signatures;
  };
  apiName: 'activateProcurementContract';
  type: 'action';
  unsanitizedApiName: 'activate-procurement-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateProcurementContract: activateProcurementContract = {
  apiName: 'activateProcurementContract',
  type: 'action',
  unsanitizedApiName: 'activate-procurement-contract',
  osdkMetadata: $osdkMetadata,
};
