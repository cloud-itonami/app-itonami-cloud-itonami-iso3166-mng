import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ForeignInvestmentScreening } from './ForeignInvestmentScreening.js';
import type { MongoliaPermitRecord } from './MongoliaPermitRecord.js';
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

export namespace MongoliaStatuteProvision {
  export type PropertyKeys =
    | 'articleNumber'
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSuperseded'
    | 'permitId'
    | 'provisionId'
    | 'provisionTextEn'
    | 'provisionTextMn'
    | 'screeningId'
    | 'statuteName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly permitRecord: $SingleLinkAccessor<MongoliaPermitRecord>;
    readonly screeningRecord: $SingleLinkAccessor<ForeignInvestmentScreening>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArticleNumber'
     */
    readonly articleNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'IsSuperseded'
     */
    readonly isSuperseded: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PermitId'
     */
    readonly permitId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProvisionId'
     */
    readonly provisionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProvisionTextEn'
     */
    readonly provisionTextEn: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProvisionTextMn'
     */
    readonly provisionTextMn: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScreeningId'
     */
    readonly screeningId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatuteName'
     */
    readonly statuteName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MongoliaStatuteProvision, MongoliaStatuteProvision.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MongoliaStatuteProvision.Props = keyof MongoliaStatuteProvision.Props,
  > = $Osdk.Instance<MongoliaStatuteProvision, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MongoliaStatuteProvision.Props = keyof MongoliaStatuteProvision.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MongoliaStatuteProvision extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MongoliaStatuteProvision';
  primaryKeyApiName: 'provisionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MongoliaStatuteProvision.ObjectSet;
    props: MongoliaStatuteProvision.Props;
    linksType: MongoliaStatuteProvision.Links;
    strictProps: MongoliaStatuteProvision.StrictProps;
    requiredProps: 'provisionId';
    apiName: 'MongoliaStatuteProvision';
    description: 'A discrete, citable provision from Mongolian statute (e.g., Investment Law 2013, SEFIL 2012 legacy references) used to ground compliance rules and permit gates.';
    displayName: 'Statute Provision';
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
      permitRecord: $ObjectMetadata.Link<MongoliaPermitRecord, false>;
      screeningRecord: $ObjectMetadata.Link<ForeignInvestmentScreening, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'provisionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArticleNumber'
       */
      articleNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'IsSuperseded'
       */
      isSuperseded: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PermitId'
       */
      permitId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvisionId'
       */
      provisionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvisionTextEn'
       */
      provisionTextEn: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvisionTextMn'
       */
      provisionTextMn: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScreeningId'
       */
      screeningId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatuteName'
       */
      statuteName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MongoliaStatuteProvision';
    status: 'ACTIVE';
    titleProperty: 'provisionId';
    type: 'object';
    visibility: undefined;
  };
}

export const MongoliaStatuteProvision = {
  type: 'object',
  apiName: 'MongoliaStatuteProvision',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'provisionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MongoliaStatuteProvision',
  },
} satisfies MongoliaStatuteProvision & { internalDoNotUseMetadata: { rid: string } } as MongoliaStatuteProvision;
