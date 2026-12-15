import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OperatorEntity } from './OperatorEntity.js';
import type { RegulatoryRequirement } from './RegulatoryRequirement.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FoodSafetyClassification {
  export type PropertyKeys =
    | 'categoryCode'
    | 'classificationId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isHazardAnalysisRequired'
    | 'regulationEffectiveDate'
    | 'riskLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly imposedRequirements: RegulatoryRequirement.ObjectSet;
    readonly operator: $SingleLinkAccessor<OperatorEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CategoryCode'
     */
    readonly categoryCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClassificationId'
     */
    readonly classificationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsHazardAnalysisRequired'
     */
    readonly isHazardAnalysisRequired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegulationEffectiveDate'
     */
    readonly regulationEffectiveDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiskLevel'
     */
    readonly riskLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FoodSafetyClassification, FoodSafetyClassification.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FoodSafetyClassification.Props = keyof FoodSafetyClassification.Props,
  > = $Osdk.Instance<FoodSafetyClassification, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FoodSafetyClassification.Props = keyof FoodSafetyClassification.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FoodSafetyClassification extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FoodSafetyClassification';
  primaryKeyApiName: 'classificationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FoodSafetyClassification.ObjectSet;
    props: FoodSafetyClassification.Props;
    linksType: FoodSafetyClassification.Links;
    strictProps: FoodSafetyClassification.StrictProps;
    requiredProps: 'classificationId';
    apiName: 'FoodSafetyClassification';
    description: 'A MAFF-administered food-safety classification record determining the regulatory category and applicable requirements for a product or service.';
    displayName: 'Food Safety Classification';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      imposedRequirements: $ObjectMetadata.Link<RegulatoryRequirement, true>;
      operator: $ObjectMetadata.Link<OperatorEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'classificationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CategoryCode'
       */
      categoryCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClassificationId'
       */
      classificationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsHazardAnalysisRequired'
       */
      isHazardAnalysisRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegulationEffectiveDate'
       */
      regulationEffectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiskLevel'
       */
      riskLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FoodSafetyClassification';
    status: 'ACTIVE';
    titleProperty: 'classificationId';
    type: 'object';
    visibility: undefined;
  };
}

export const FoodSafetyClassification = {
  type: 'object',
  apiName: 'FoodSafetyClassification',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'classificationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FoodSafetyClassification',
  },
} satisfies FoodSafetyClassification & { internalDoNotUseMetadata: { rid: string } } as FoodSafetyClassification;
