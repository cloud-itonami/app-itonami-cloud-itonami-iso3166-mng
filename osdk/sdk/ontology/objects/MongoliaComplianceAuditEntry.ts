import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace MongoliaComplianceAuditEntry {
  export type PropertyKeys =
    | 'actorId'
    | 'auditEntryId'
    | 'auditHash'
    | 'createdAt'
    | 'egressPermitted'
    | 'eventTimestamp'
    | 'eventType'
    | 'executionMode'
    | 'governanceStatus'
    | 'relatedEntityId'
    | 'updatedAt'
    | 'validationDigest';

  export type Links = {};

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorId'
     */
    readonly actorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuditEntryId'
     */
    readonly auditEntryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AuditHash'
     */
    readonly auditHash: $PropType['string'] | undefined;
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
     *   display name: 'EventTimestamp'
     */
    readonly eventTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EventType'
     */
    readonly eventType: $PropType['string'] | undefined;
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
     *   display name: 'RelatedEntityId'
     */
    readonly relatedEntityId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MongoliaComplianceAuditEntry, MongoliaComplianceAuditEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MongoliaComplianceAuditEntry.Props = keyof MongoliaComplianceAuditEntry.Props,
  > = $Osdk.Instance<MongoliaComplianceAuditEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MongoliaComplianceAuditEntry.Props = keyof MongoliaComplianceAuditEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MongoliaComplianceAuditEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MongoliaComplianceAuditEntry';
  primaryKeyApiName: 'auditEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MongoliaComplianceAuditEntry.ObjectSet;
    props: MongoliaComplianceAuditEntry.Props;
    linksType: MongoliaComplianceAuditEntry.Links;
    strictProps: MongoliaComplianceAuditEntry.StrictProps;
    requiredProps: 'auditEntryId';
    apiName: 'MongoliaComplianceAuditEntry';
    description: 'An immutable audit-ledger entry recording a compliance-relevant event (filing submission, permit issuance, screening decision) for traceability under the audit-ledger technology re';
    displayName: 'Compliance Audit Entry';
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
    links: {};
    pluralDisplayName: '';
    primaryKeyApiName: 'auditEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorId'
       */
      actorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuditEntryId'
       */
      auditEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuditHash'
       */
      auditHash: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EventTimestamp'
       */
      eventTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EventType'
       */
      eventType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'RelatedEntityId'
       */
      relatedEntityId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MongoliaComplianceAuditEntry';
    status: 'ACTIVE';
    titleProperty: 'auditEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const MongoliaComplianceAuditEntry = {
  type: 'object',
  apiName: 'MongoliaComplianceAuditEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'auditEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MongoliaComplianceAuditEntry',
  },
} satisfies MongoliaComplianceAuditEntry & {
  internalDoNotUseMetadata: { rid: string };
} as MongoliaComplianceAuditEntry;
