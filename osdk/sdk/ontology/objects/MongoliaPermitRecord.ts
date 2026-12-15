import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketEntryPhase } from './MarketEntryPhase.js';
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

export namespace MongoliaPermitRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expiryDate'
    | 'governanceStatus'
    | 'issueDate'
    | 'issuingAuthority'
    | 'linkedStatuteProvisionId'
    | 'permitId'
    | 'permitStatus'
    | 'permitType'
    | 'phaseId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authorizingProvisions: MongoliaStatuteProvision.ObjectSet;
    readonly sourcePhase: $SingleLinkAccessor<MarketEntryPhase>;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpiryDate'
     */
    readonly expiryDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssueDate'
     */
    readonly issueDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuingAuthority'
     */
    readonly issuingAuthority: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinkedStatuteProvisionId'
     */
    readonly linkedStatuteProvisionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PermitId'
     */
    readonly permitId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PermitStatus'
     */
    readonly permitStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PermitType'
     */
    readonly permitType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MongoliaPermitRecord, MongoliaPermitRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MongoliaPermitRecord.Props = keyof MongoliaPermitRecord.Props,
  > = $Osdk.Instance<MongoliaPermitRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MongoliaPermitRecord.Props = keyof MongoliaPermitRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MongoliaPermitRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MongoliaPermitRecord';
  primaryKeyApiName: 'permitId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MongoliaPermitRecord.ObjectSet;
    props: MongoliaPermitRecord.Props;
    linksType: MongoliaPermitRecord.Links;
    strictProps: MongoliaPermitRecord.StrictProps;
    requiredProps: 'permitId';
    apiName: 'MongoliaPermitRecord';
    description: 'An issued or pending permit, license, or permission granted by a Mongolian regulatory authority (MED, GASR, or sectoral regulator) as part of a market-entry filing.';
    displayName: 'Permit Record';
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
      authorizingProvisions: $ObjectMetadata.Link<MongoliaStatuteProvision, true>;
      sourcePhase: $ObjectMetadata.Link<MarketEntryPhase, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'permitId';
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpiryDate'
       */
      expiryDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssueDate'
       */
      issueDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuingAuthority'
       */
      issuingAuthority: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkedStatuteProvisionId'
       */
      linkedStatuteProvisionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PermitId'
       */
      permitId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PermitStatus'
       */
      permitStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PermitType'
       */
      permitType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MongoliaPermitRecord';
    status: 'ACTIVE';
    titleProperty: 'permitId';
    type: 'object';
    visibility: undefined;
  };
}

export const MongoliaPermitRecord = {
  type: 'object',
  apiName: 'MongoliaPermitRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'permitId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MongoliaPermitRecord',
  },
} satisfies MongoliaPermitRecord & { internalDoNotUseMetadata: { rid: string } } as MongoliaPermitRecord;
