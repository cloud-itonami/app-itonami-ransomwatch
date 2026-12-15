import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace containAffectedAsset {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetHostname: {
      displayName: 'AssetHostname';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assetIpRange: {
      displayName: 'AssetIpRange';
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
      nullable: false;
      type: 'string';
    };
    environmentTier: {
      displayName: 'EnvironmentTier';
      multiplicity: false;
      nullable: false;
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
    isDecommissioned: {
      displayName: 'IsDecommissioned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastPatchedAt: {
      displayName: 'LastPatchedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Marks an AffectedAsset as contained by setting isDecommissioned or applying network isolation flags.
   */
  export interface Params {
    readonly assetHostname: ActionParam.PrimitiveType<'string'>;

    readonly assetIpRange: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly environmentTier: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDecommissioned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastPatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an AffectedAsset as contained by setting isDecommissioned or applying network isolation flags.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: containAffectedAsset.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<containAffectedAsset.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an AffectedAsset as contained by setting isDecommissioned or applying network isolation flags.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetHostname
 * @param {ActionParam.PrimitiveType<"string">} assetIpRange
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} environmentTier
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDecommissioned]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastPatchedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface containAffectedAsset extends ActionDefinition<containAffectedAsset.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'containAffectedAsset';
    description: 'Marks an AffectedAsset as contained by setting isDecommissioned or applying network isolation flags.';
    displayName: 'Contain Affected Asset';
    modifiedEntities: {
      AffectedAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: containAffectedAsset.ParamsDefinition;
    rid: 'ri.action.contain-affected-asset';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'contain-affected-asset';

    signatures: containAffectedAsset.Signatures;
  };
  apiName: 'containAffectedAsset';
  type: 'action';
  unsanitizedApiName: 'contain-affected-asset';
  osdkMetadata: typeof $osdkMetadata;
}

export const containAffectedAsset: containAffectedAsset = {
  apiName: 'containAffectedAsset',
  type: 'action',
  unsanitizedApiName: 'contain-affected-asset',
  osdkMetadata: $osdkMetadata,
};
