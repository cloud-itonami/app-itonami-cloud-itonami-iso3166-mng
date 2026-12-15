import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MongoliaLegalEntity } from './MongoliaLegalEntity.js';
import type { MongoliaStatuteProvision } from './MongoliaStatuteProvision.js';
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

export namespace ForeignInvestmentScreening {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'foreignStateOwnershipPct'
    | 'governanceStatus'
    | 'investorJurisdiction'
    | 'medPermissionRequired'
    | 'screeningDecisionDate'
    | 'screeningId'
    | 'screeningTriggerSector'
    | 'targetOwnershipPct'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly applicableProvisions: MongoliaStatuteProvision.ObjectSet;
    readonly subjectEntity: $SingleLinkAccessor<MongoliaLegalEntity>;
  }

  export interface Props {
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
     *   display name: 'ForeignStateOwnershipPct'
     */
    readonly foreignStateOwnershipPct: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InvestorJurisdiction'
     */
    readonly investorJurisdiction: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MedPermissionRequired'
     */
    readonly medPermissionRequired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScreeningDecisionDate'
     */
    readonly screeningDecisionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScreeningId'
     */
    readonly screeningId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ScreeningTriggerSector'
     */
    readonly screeningTriggerSector: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetOwnershipPct'
     */
    readonly targetOwnershipPct: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ForeignInvestmentScreening, ForeignInvestmentScreening.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForeignInvestmentScreening.Props = keyof ForeignInvestmentScreening.Props,
  > = $Osdk.Instance<ForeignInvestmentScreening, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForeignInvestmentScreening.Props = keyof ForeignInvestmentScreening.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ForeignInvestmentScreening extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ForeignInvestmentScreening';
  primaryKeyApiName: 'screeningId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ForeignInvestmentScreening.ObjectSet;
    props: ForeignInvestmentScreening.Props;
    linksType: ForeignInvestmentScreening.Links;
    strictProps: ForeignInvestmentScreening.StrictProps;
    requiredProps: 'screeningId';
    apiName: 'ForeignInvestmentScreening';
    description: 'A screening record triggered when a foreign-state-owned investor seeks to hold 33%+ of a Mongolian entity in mining, banking and finance, or publication/media/communication sectors';
    displayName: 'Foreign Investment Screening Record';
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
      applicableProvisions: $ObjectMetadata.Link<MongoliaStatuteProvision, true>;
      subjectEntity: $ObjectMetadata.Link<MongoliaLegalEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'screeningId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'ForeignStateOwnershipPct'
       */
      foreignStateOwnershipPct: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InvestorJurisdiction'
       */
      investorJurisdiction: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MedPermissionRequired'
       */
      medPermissionRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScreeningDecisionDate'
       */
      screeningDecisionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScreeningId'
       */
      screeningId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScreeningTriggerSector'
       */
      screeningTriggerSector: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetOwnershipPct'
       */
      targetOwnershipPct: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.ForeignInvestmentScreening';
    status: 'ACTIVE';
    titleProperty: 'screeningId';
    type: 'object';
    visibility: undefined;
  };
}

export const ForeignInvestmentScreening = {
  type: 'object',
  apiName: 'ForeignInvestmentScreening',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'screeningId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ForeignInvestmentScreening',
  },
} satisfies ForeignInvestmentScreening & { internalDoNotUseMetadata: { rid: string } } as ForeignInvestmentScreening;
