import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FoodSafetyClassification } from './FoodSafetyClassification.js';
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

export namespace RegulatoryRequirement {
  export type PropertyKeys =
    | 'classificationId'
    | 'createdAt'
    | 'egressPermitted'
    | 'enforcementDate'
    | 'executionMode'
    | 'governanceStatus'
    | 'isMandatory'
    | 'legalBasis'
    | 'requirementId'
    | 'requirementText'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly classification: $SingleLinkAccessor<FoodSafetyClassification>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ClassificationId'
     */
    readonly classificationId: $PropType['string'] | undefined;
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
     *   display name: 'EnforcementDate'
     */
    readonly enforcementDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsMandatory'
     */
    readonly isMandatory: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LegalBasis'
     */
    readonly legalBasis: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequirementId'
     */
    readonly requirementId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RequirementText'
     */
    readonly requirementText: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RegulatoryRequirement, RegulatoryRequirement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryRequirement.Props = keyof RegulatoryRequirement.Props,
  > = $Osdk.Instance<RegulatoryRequirement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryRequirement.Props = keyof RegulatoryRequirement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegulatoryRequirement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegulatoryRequirement';
  primaryKeyApiName: 'requirementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegulatoryRequirement.ObjectSet;
    props: RegulatoryRequirement.Props;
    linksType: RegulatoryRequirement.Links;
    strictProps: RegulatoryRequirement.StrictProps;
    requiredProps: 'requirementId';
    apiName: 'RegulatoryRequirement';
    description: 'A specific MAFF regulatory requirement or labeling obligation that must be satisfied for a product category or procurement contract.';
    displayName: 'Regulatory Requirement';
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
      classification: $ObjectMetadata.Link<FoodSafetyClassification, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'requirementId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ClassificationId'
       */
      classificationId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EnforcementDate'
       */
      enforcementDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsMandatory'
       */
      isMandatory: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LegalBasis'
       */
      legalBasis: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequirementId'
       */
      requirementId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequirementText'
       */
      requirementText: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RegulatoryRequirement';
    status: 'ACTIVE';
    titleProperty: 'requirementId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegulatoryRequirement = {
  type: 'object',
  apiName: 'RegulatoryRequirement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'requirementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegulatoryRequirement',
  },
} satisfies RegulatoryRequirement & { internalDoNotUseMetadata: { rid: string } } as RegulatoryRequirement;
