import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issuePermit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    issueDate: {
      displayName: 'IssueDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    issuingAuthority: {
      displayName: 'IssuingAuthority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    linkedStatuteProvisionId: {
      displayName: 'LinkedStatuteProvisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    permitId: {
      displayName: 'PermitId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    permitStatus: {
      displayName: 'PermitStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    permitType: {
      displayName: 'PermitType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: true;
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
   * Record the issuance of a permit or license by a regulatory authority, linking it to the authorizing statute provision and the originating phase.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issueDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly issuingAuthority: ActionParam.PrimitiveType<'string'>;

    readonly linkedStatuteProvisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly permitId: ActionParam.PrimitiveType<'string'>;

    readonly permitStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly permitType: ActionParam.PrimitiveType<'string'>;

    readonly phaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record the issuance of a permit or license by a regulatory authority, linking it to the authorizing statute provision and the originating phase.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issuePermit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issuePermit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record the issuance of a permit or license by a regulatory authority, linking it to the authorizing statute provision and the originating phase.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issueDate
 * @param {ActionParam.PrimitiveType<"string">} issuingAuthority
 * @param {ActionParam.PrimitiveType<"string">} [linkedStatuteProvisionId]
 * @param {ActionParam.PrimitiveType<"string">} permitId
 * @param {ActionParam.PrimitiveType<"string">} [permitStatus]
 * @param {ActionParam.PrimitiveType<"string">} permitType
 * @param {ActionParam.PrimitiveType<"string">} [phaseId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issuePermit extends ActionDefinition<issuePermit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issuePermit';
    description: 'Record the issuance of a permit or license by a regulatory authority, linking it to the authorizing statute provision and the originating phase.';
    displayName: 'Issue Permit';
    modifiedEntities: {
      MongoliaPermitRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: issuePermit.ParamsDefinition;
    rid: 'ri.action.issue-permit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-permit';

    signatures: issuePermit.Signatures;
  };
  apiName: 'issuePermit';
  type: 'action';
  unsanitizedApiName: 'issue-permit';
  osdkMetadata: typeof $osdkMetadata;
}

export const issuePermit: issuePermit = {
  apiName: 'issuePermit',
  type: 'action',
  unsanitizedApiName: 'issue-permit',
  osdkMetadata: $osdkMetadata,
};
