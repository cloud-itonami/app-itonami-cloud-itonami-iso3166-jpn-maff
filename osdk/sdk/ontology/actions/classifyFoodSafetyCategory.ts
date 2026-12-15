import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyFoodSafetyCategory {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    categoryCode: {
      displayName: 'CategoryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    classificationId: {
      displayName: 'ClassificationId';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isHazardAnalysisRequired: {
      displayName: 'IsHazardAnalysisRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    regulationEffectiveDate: {
      displayName: 'RegulationEffectiveDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Assign or update a MAFF food-safety classification record including risk level and HACCP requirement determination.
   */
  export interface Params {
    readonly categoryCode: ActionParam.PrimitiveType<'string'>;

    readonly classificationId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHazardAnalysisRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly regulationEffectiveDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly riskLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign or update a MAFF food-safety classification record including risk level and HACCP requirement determination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyFoodSafetyCategory.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyFoodSafetyCategory.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign or update a MAFF food-safety classification record including risk level and HACCP requirement determination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} categoryCode
 * @param {ActionParam.PrimitiveType<"string">} classificationId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHazardAnalysisRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} regulationEffectiveDate
 * @param {ActionParam.PrimitiveType<"integer">} riskLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyFoodSafetyCategory extends ActionDefinition<classifyFoodSafetyCategory.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyFoodSafetyCategory';
    description: 'Assign or update a MAFF food-safety classification record including risk level and HACCP requirement determination.';
    displayName: 'Classify Food Safety Category';
    modifiedEntities: {
      FoodSafetyClassification: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyFoodSafetyCategory.ParamsDefinition;
    rid: 'ri.action.classify-food-safety-category';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-food-safety-category';

    signatures: classifyFoodSafetyCategory.Signatures;
  };
  apiName: 'classifyFoodSafetyCategory';
  type: 'action';
  unsanitizedApiName: 'classify-food-safety-category';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyFoodSafetyCategory: classifyFoodSafetyCategory = {
  apiName: 'classifyFoodSafetyCategory',
  type: 'action',
  unsanitizedApiName: 'classify-food-safety-category',
  osdkMetadata: $osdkMetadata,
};
