import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateJasCertificationStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditorOrganization: {
      displayName: 'AuditorOrganization';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    certificationId: {
      displayName: 'CertificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certificationStatus: {
      displayName: 'CertificationStatus';
      multiplicity: false;
      nullable: false;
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
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedDate: {
      displayName: 'IssuedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    jasStandardCode: {
      displayName: 'JasStandardCode';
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
   * Update the status of a JAS certification record (e.g., mark as active, expired, or revoked) and record audit trail.
   */
  export interface Params {
    readonly auditorOrganization?: ActionParam.PrimitiveType<'string'> | null;

    readonly certificationId: ActionParam.PrimitiveType<'string'>;

    readonly certificationStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly jasStandardCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the status of a JAS certification record (e.g., mark as active, expired, or revoked) and record audit trail.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateJasCertificationStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateJasCertificationStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the status of a JAS certification record (e.g., mark as active, expired, or revoked) and record audit trail.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [auditorOrganization]
 * @param {ActionParam.PrimitiveType<"string">} certificationId
 * @param {ActionParam.PrimitiveType<"string">} certificationStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedDate
 * @param {ActionParam.PrimitiveType<"string">} jasStandardCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateJasCertificationStatus extends ActionDefinition<updateJasCertificationStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateJasCertificationStatus';
    description: 'Update the status of a JAS certification record (e.g., mark as active, expired, or revoked) and record audit trail.';
    displayName: 'Update JAS Certification Status';
    modifiedEntities: {
      JasCertificationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: updateJasCertificationStatus.ParamsDefinition;
    rid: 'ri.action.update-jas-certification-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-jas-certification-status';

    signatures: updateJasCertificationStatus.Signatures;
  };
  apiName: 'updateJasCertificationStatus';
  type: 'action';
  unsanitizedApiName: 'update-jas-certification-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateJasCertificationStatus: updateJasCertificationStatus = {
  apiName: 'updateJasCertificationStatus',
  type: 'action',
  unsanitizedApiName: 'update-jas-certification-status',
  osdkMetadata: $osdkMetadata,
};
