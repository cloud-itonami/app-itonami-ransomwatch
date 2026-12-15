import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyRecoveryCheckpoint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkpointName: {
      displayName: 'CheckpointName';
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
    isBlocking: {
      displayName: 'IsBlocking';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    responsibleTeam: {
      displayName: 'ResponsibleTeam';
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
    verificationScore: {
      displayName: 'VerificationScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Records verification of a RecoveryCheckpoint by updating verifiedAt and verificationScore.
   */
  export interface Params {
    readonly checkpointName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBlocking?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly responsibleTeam?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationScore: ActionParam.PrimitiveType<'double'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records verification of a RecoveryCheckpoint by updating verifiedAt and verificationScore.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyRecoveryCheckpoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyRecoveryCheckpoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records verification of a RecoveryCheckpoint by updating verifiedAt and verificationScore.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkpointName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBlocking]
 * @param {ActionParam.PrimitiveType<"string">} [responsibleTeam]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} verificationScore
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface verifyRecoveryCheckpoint extends ActionDefinition<verifyRecoveryCheckpoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyRecoveryCheckpoint';
    description: 'Records verification of a RecoveryCheckpoint by updating verifiedAt and verificationScore.';
    displayName: 'Verify Recovery Checkpoint';
    modifiedEntities: {
      RecoveryCheckpoint: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyRecoveryCheckpoint.ParamsDefinition;
    rid: 'ri.action.verify-recovery-checkpoint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-recovery-checkpoint';

    signatures: verifyRecoveryCheckpoint.Signatures;
  };
  apiName: 'verifyRecoveryCheckpoint';
  type: 'action';
  unsanitizedApiName: 'verify-recovery-checkpoint';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyRecoveryCheckpoint: verifyRecoveryCheckpoint = {
  apiName: 'verifyRecoveryCheckpoint',
  type: 'action',
  unsanitizedApiName: 'verify-recovery-checkpoint',
  osdkMetadata: $osdkMetadata,
};
