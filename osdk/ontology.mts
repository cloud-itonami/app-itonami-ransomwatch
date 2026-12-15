import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-ransomwatch under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRansomIncident = defineObject({
  apiName: "RansomIncident",
  displayName: "Ransom Incident",
  pluralDisplayName: "Ransom Incidents",
  description: "A confirmed ransomware incident affecting one or more assets in the monitored environment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentCode: str(),
    detectedAt: ts(),
    severityLevel: int(),
    isContained: bool(),
    ransomDemandAmount: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAffectedAsset = defineObject({
  apiName: "AffectedAsset",
  displayName: "Affected Asset",
  pluralDisplayName: "Affected Assets",
  description: "A compute, storage, or network asset impacted by a ransomware incident.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetHostname: str(),
    assetIpRange: str(),
    environmentTier: str(),
    lastPatchedAt: ts(),
    isDecommissioned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThreatActor = defineObject({
  apiName: "ThreatActor",
  displayName: "Threat Actor",
  pluralDisplayName: "Threat Actors",
  description: "A known or suspected threat actor group or individual responsible for ransomware activity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorAlias: str(),
    originRegion: str(),
    firstObservedAt: ts(),
    attributionConfidence: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMitigationPlaybook = defineObject({
  apiName: "MitigationPlaybook",
  displayName: "Mitigation Playbook",
  pluralDisplayName: "Mitigation Playbooks",
  description: "A documented response procedure for containing and recovering from a ransomware incident.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    playbookTitle: str(),
    procedureCount: int(),
    lastRevisedAt: ts(),
    isAutomated: bool(),
    estimatedRecoveryHours: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDetectionSignal = defineObject({
  apiName: "DetectionSignal",
  displayName: "Detection Signal",
  pluralDisplayName: "Detection Signals",
  description: "A telemetry or log event that triggered or contributed to the identification of a ransomware incident.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalSource: str(),
    signalType: str(),
    emittedAt: ts(),
    confidenceScore: dbl(),
    isFalsePositive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecoveryCheckpoint = defineObject({
  apiName: "RecoveryCheckpoint",
  displayName: "Recovery Checkpoint",
  pluralDisplayName: "Recovery Checkpoints",
  description: "A milestone in the recovery process verifying that an affected asset has been restored to operational state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkpointName: str(),
    verifiedAt: ts(),
    verificationScore: dbl(),
    isBlocking: bool(),
    responsibleTeam: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIncidentAffectsAsset = defineLink({
  apiName: "incidentAffectsAsset",
  one: {
    object: objRansomIncident,
    metadata: {
      apiName: "affectedAssets",
      displayName: "affectedAssets",
      pluralDisplayName: "affectedAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAffectedAsset,
    metadata: {
      apiName: "incident",
      displayName: "incident",
      pluralDisplayName: "incident",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIncidentAttributedToActor = defineLink({
  apiName: "incidentAttributedToActor",
  one: {
    object: objRansomIncident,
    metadata: {
      apiName: "attributedActors",
      displayName: "attributedActors",
      pluralDisplayName: "attributedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThreatActor,
    metadata: {
      apiName: "incident",
      displayName: "incident",
      pluralDisplayName: "incident",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIncidentTriggersPlaybook = defineLink({
  apiName: "incidentTriggersPlaybook",
  one: {
    object: objRansomIncident,
    metadata: {
      apiName: "triggeredPlaybooks",
      displayName: "triggeredPlaybooks",
      pluralDisplayName: "triggeredPlaybooks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMitigationPlaybook,
    metadata: {
      apiName: "incident",
      displayName: "incident",
      pluralDisplayName: "incident",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSignalDetectedInIncident = defineLink({
  apiName: "signalDetectedInIncident",
  one: {
    object: objDetectionSignal,
    metadata: {
      apiName: "detectedIncidents",
      displayName: "detectedIncidents",
      pluralDisplayName: "detectedIncidents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRansomIncident,
    metadata: {
      apiName: "signal",
      displayName: "signal",
      pluralDisplayName: "signal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCheckpointBelongsToIncident = defineLink({
  apiName: "checkpointBelongsToIncident",
  one: {
    object: objRecoveryCheckpoint,
    metadata: {
      apiName: "checkpoints",
      displayName: "checkpoints",
      pluralDisplayName: "checkpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRansomIncident,
    metadata: {
      apiName: "incident",
      displayName: "incident",
      pluralDisplayName: "incident",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDeclareRansomIncident = defineCreateObjectAction({
  objectType: objRansomIncident,
  apiName: "declare-ransom-incident",
  displayName: "Declare Ransom Incident",
  description: "Creates a new RansomIncident record when a ransomware event is confirmed, setting initial severity and detection timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentCode: reqStr(),
    detectedAt: reqTs(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateIncidentSeverity = defineCreateObjectAction({
  objectType: objRansomIncident,
  apiName: "escalate-incident-severity",
  displayName: "Escalate Incident Severity",
  description: "Increases the severityLevel of an existing RansomIncident and optionally notifies relevant response teams.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentCode: reqStr(),
    detectedAt: reqTs(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionContainAffectedAsset = defineCreateObjectAction({
  objectType: objAffectedAsset,
  apiName: "contain-affected-asset",
  displayName: "Contain Affected Asset",
  description: "Marks an AffectedAsset as contained by setting isDecommissioned or applying network isolation flags.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetHostname: reqStr(),
    assetIpRange: reqStr(),
    environmentTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateMitigationPlaybook = defineCreateObjectAction({
  objectType: objMitigationPlaybook,
  apiName: "activate-mitigation-playbook",
  displayName: "Activate Mitigation Playbook",
  description: "Initiates execution of a MitigationPlaybook linked to an active RansomIncident.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    playbookTitle: reqStr(),
    procedureCount: reqInt(),
    lastRevisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyRecoveryCheckpoint = defineCreateObjectAction({
  objectType: objRecoveryCheckpoint,
  apiName: "verify-recovery-checkpoint",
  displayName: "Verify Recovery Checkpoint",
  description: "Records verification of a RecoveryCheckpoint by updating verifiedAt and verificationScore.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkpointName: reqStr(),
    verifiedAt: reqTs(),
    verificationScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagFalsePositiveSignal = defineCreateObjectAction({
  objectType: objDetectionSignal,
  apiName: "flag-false-positive-signal",
  displayName: "Flag False Positive Signal",
  description: "Marks a DetectionSignal as isFalsePositive to remove it from active incident correlation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalSource: reqStr(),
    signalType: reqStr(),
    emittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
