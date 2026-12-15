import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateMitigationPlaybook {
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
      nullable: false;
      type: 'string';
    };
    estimatedRecoveryHours: {
      displayName: 'EstimatedRecoveryHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isAutomated: {
      displayName: 'IsAutomated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRevisedAt: {
      displayName: 'LastRevisedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    playbookTitle: {
      displayName: 'PlaybookTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    procedureCount: {
      displayName: 'ProcedureCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Initiates execution of a MitigationPlaybook linked to an active RansomIncident.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedRecoveryHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAutomated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRevisedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly playbookTitle: ActionParam.PrimitiveType<'string'>;

    readonly procedureCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates execution of a MitigationPlaybook linked to an active RansomIncident.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateMitigationPlaybook.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateMitigationPlaybook.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates execution of a MitigationPlaybook linked to an active RansomIncident.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [estimatedRecoveryHours]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAutomated]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastRevisedAt
 * @param {ActionParam.PrimitiveType<"string">} playbookTitle
 * @param {ActionParam.PrimitiveType<"integer">} procedureCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateMitigationPlaybook extends ActionDefinition<activateMitigationPlaybook.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateMitigationPlaybook';
    description: 'Initiates execution of a MitigationPlaybook linked to an active RansomIncident.';
    displayName: 'Activate Mitigation Playbook';
    modifiedEntities: {
      MitigationPlaybook: {
        created: true;
        modified: false;
      };
    };
    parameters: activateMitigationPlaybook.ParamsDefinition;
    rid: 'ri.action.activate-mitigation-playbook';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-mitigation-playbook';

    signatures: activateMitigationPlaybook.Signatures;
  };
  apiName: 'activateMitigationPlaybook';
  type: 'action';
  unsanitizedApiName: 'activate-mitigation-playbook';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateMitigationPlaybook: activateMitigationPlaybook = {
  apiName: 'activateMitigationPlaybook',
  type: 'action',
  unsanitizedApiName: 'activate-mitigation-playbook',
  osdkMetadata: $osdkMetadata,
};
