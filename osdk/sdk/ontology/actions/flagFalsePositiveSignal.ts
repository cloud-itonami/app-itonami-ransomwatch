import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagFalsePositiveSignal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    emittedAt: {
      displayName: 'EmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    entityId: {
      displayName: 'EntityId';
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
    isFalsePositive: {
      displayName: 'IsFalsePositive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    signalSource: {
      displayName: 'SignalSource';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signalType: {
      displayName: 'SignalType';
      multiplicity: false;
      nullable: false;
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
   * Marks a DetectionSignal as isFalsePositive to remove it from active incident correlation.
   */
  export interface Params {
    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFalsePositive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly signalSource: ActionParam.PrimitiveType<'string'>;

    readonly signalType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a DetectionSignal as isFalsePositive to remove it from active incident correlation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagFalsePositiveSignal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagFalsePositiveSignal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a DetectionSignal as isFalsePositive to remove it from active incident correlation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} emittedAt
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFalsePositive]
 * @param {ActionParam.PrimitiveType<"string">} signalSource
 * @param {ActionParam.PrimitiveType<"string">} signalType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagFalsePositiveSignal extends ActionDefinition<flagFalsePositiveSignal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagFalsePositiveSignal';
    description: 'Marks a DetectionSignal as isFalsePositive to remove it from active incident correlation.';
    displayName: 'Flag False Positive Signal';
    modifiedEntities: {
      DetectionSignal: {
        created: true;
        modified: false;
      };
    };
    parameters: flagFalsePositiveSignal.ParamsDefinition;
    rid: 'ri.action.flag-false-positive-signal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-false-positive-signal';

    signatures: flagFalsePositiveSignal.Signatures;
  };
  apiName: 'flagFalsePositiveSignal';
  type: 'action';
  unsanitizedApiName: 'flag-false-positive-signal';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagFalsePositiveSignal: flagFalsePositiveSignal = {
  apiName: 'flagFalsePositiveSignal',
  type: 'action',
  unsanitizedApiName: 'flag-false-positive-signal',
  osdkMetadata: $osdkMetadata,
};
