import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateIncidentSeverity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedAt: {
      displayName: 'DetectedAt';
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
    incidentCode: {
      displayName: 'IncidentCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isContained: {
      displayName: 'IsContained';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ransomDemandAmount: {
      displayName: 'RansomDemandAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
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
   * Increases the severityLevel of an existing RansomIncident and optionally notifies relevant response teams.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incidentCode: ActionParam.PrimitiveType<'string'>;

    readonly isContained?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ransomDemandAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Increases the severityLevel of an existing RansomIncident and optionally notifies relevant response teams.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateIncidentSeverity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateIncidentSeverity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Increases the severityLevel of an existing RansomIncident and optionally notifies relevant response teams.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} detectedAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} incidentCode
 * @param {ActionParam.PrimitiveType<"boolean">} [isContained]
 * @param {ActionParam.PrimitiveType<"double">} [ransomDemandAmount]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateIncidentSeverity extends ActionDefinition<escalateIncidentSeverity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateIncidentSeverity';
    description: 'Increases the severityLevel of an existing RansomIncident and optionally notifies relevant response teams.';
    displayName: 'Escalate Incident Severity';
    modifiedEntities: {
      RansomIncident: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateIncidentSeverity.ParamsDefinition;
    rid: 'ri.action.escalate-incident-severity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-incident-severity';

    signatures: escalateIncidentSeverity.Signatures;
  };
  apiName: 'escalateIncidentSeverity';
  type: 'action';
  unsanitizedApiName: 'escalate-incident-severity';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateIncidentSeverity: escalateIncidentSeverity = {
  apiName: 'escalateIncidentSeverity',
  type: 'action',
  unsanitizedApiName: 'escalate-incident-severity',
  osdkMetadata: $osdkMetadata,
};
