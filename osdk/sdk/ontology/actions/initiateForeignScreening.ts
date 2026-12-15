import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateForeignScreening {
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
    foreignStateOwnershipPct: {
      displayName: 'ForeignStateOwnershipPct';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    investorJurisdiction: {
      displayName: 'InvestorJurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    medPermissionRequired: {
      displayName: 'MedPermissionRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    screeningDecisionDate: {
      displayName: 'ScreeningDecisionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    screeningId: {
      displayName: 'ScreeningId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningTriggerSector: {
      displayName: 'ScreeningTriggerSector';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetOwnershipPct: {
      displayName: 'TargetOwnershipPct';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Open a foreign-investment screening case when a foreign-state-owned investor intends to acquire 33%+ of a Mongolian entity in a screened sector.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly foreignStateOwnershipPct: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly investorJurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly medPermissionRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly screeningDecisionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly screeningId: ActionParam.PrimitiveType<'string'>;

    readonly screeningTriggerSector?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetOwnershipPct: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Open a foreign-investment screening case when a foreign-state-owned investor intends to acquire 33%+ of a Mongolian entity in a screened sector.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateForeignScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateForeignScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Open a foreign-investment screening case when a foreign-state-owned investor intends to acquire 33%+ of a Mongolian entity in a screened sector.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} foreignStateOwnershipPct
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} investorJurisdiction
 * @param {ActionParam.PrimitiveType<"boolean">} [medPermissionRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} [screeningDecisionDate]
 * @param {ActionParam.PrimitiveType<"string">} screeningId
 * @param {ActionParam.PrimitiveType<"string">} [screeningTriggerSector]
 * @param {ActionParam.PrimitiveType<"double">} targetOwnershipPct
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateForeignScreening extends ActionDefinition<initiateForeignScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateForeignScreening';
    description: 'Open a foreign-investment screening case when a foreign-state-owned investor intends to acquire 33%+ of a Mongolian entity in a screened sector.';
    displayName: 'Initiate Foreign Investment Screening';
    modifiedEntities: {
      ForeignInvestmentScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateForeignScreening.ParamsDefinition;
    rid: 'ri.action.initiate-foreign-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-foreign-screening';

    signatures: initiateForeignScreening.Signatures;
  };
  apiName: 'initiateForeignScreening';
  type: 'action';
  unsanitizedApiName: 'initiate-foreign-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateForeignScreening: initiateForeignScreening = {
  apiName: 'initiateForeignScreening',
  type: 'action',
  unsanitizedApiName: 'initiate-foreign-screening',
  osdkMetadata: $osdkMetadata,
};
