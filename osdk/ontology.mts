import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRansomIncident = defineObject({
  apiName: "RansomIncident",
  displayName: "Ransom Incident",
  pluralDisplayName: "Ransom Incidents",
  description: "A confirmed ransomware incident tracked from initial detection through containment and recovery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentTitle: str(),
    severityLevel: int(),
    declaredAt: ts(),
    isContained: bool(),
    estimatedImpactUsd: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDetectionSignal = defineObject({
  apiName: "DetectionSignal",
  displayName: "Detection Signal",
  pluralDisplayName: "Detection Signals",
  description: "A security signal or alert that contributed to or triggered a ransom incident.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalSource: str(),
    detectedAt: ts(),
    confidenceScore: dbl(),
    isFalsePositive: bool(),
    signalType: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAffectedAsset = defineObject({
  apiName: "AffectedAsset",
  displayName: "Affected Asset",
  pluralDisplayName: "Affected Assets",
  description: "A cloud or on-premises asset impacted by a ransomware incident.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetName: str(),
    assetType: str(),
    isIsolated: bool(),
    lastKnownHealthyAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThreatActor = defineObject({
  apiName: "ThreatActor",
  displayName: "Threat Actor",
  pluralDisplayName: "Threat Actors",
  description: "An identified threat actor or ransomware group associated with an incident.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorAlias: str(),
    attributionConfidence: dbl(),
    firstObservedAt: ts(),
    knownTactics: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMitigationPlaybook = defineObject({
  apiName: "MitigationPlaybook",
  displayName: "Mitigation Playbook",
  pluralDisplayName: "Mitigation Playbooks",
  description: "A predefined response playbook activated during a ransomware incident.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    playbookName: str(),
    isActive: bool(),
    activatedAt: ts(),
    stepCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecoveryCheckpoint = defineObject({
  apiName: "RecoveryCheckpoint",
  displayName: "Recovery Checkpoint",
  pluralDisplayName: "Recovery Checkpoints",
  description: "A verified recovery milestone confirming restoration progress for an affected asset or incident.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkpointLabel: str(),
    isVerified: bool(),
    verifiedAt: ts(),
    dataIntegrityScore: dbl(),
    restorationProgressPct: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIncidentHasDetectionSignal = defineLink({
  apiName: "incidentHasDetectionSignal",
  one: {
    object: objRansomIncident,
    metadata: {
      apiName: "detectionSignals",
      displayName: "detectionSignals",
      pluralDisplayName: "detectionSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDetectionSignal,
    metadata: {
      apiName: "incident",
      displayName: "incident",
      pluralDisplayName: "incident",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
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
      apiName: "threatActors",
      displayName: "threatActors",
      pluralDisplayName: "threatActors",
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
      apiName: "mitigationPlaybooks",
      displayName: "mitigationPlaybooks",
      pluralDisplayName: "mitigationPlaybooks",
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

export const linkAssetHasRecoveryCheckpoint = defineLink({
  apiName: "assetHasRecoveryCheckpoint",
  one: {
    object: objAffectedAsset,
    metadata: {
      apiName: "recoveryCheckpoints",
      displayName: "recoveryCheckpoints",
      pluralDisplayName: "recoveryCheckpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecoveryCheckpoint,
    metadata: {
      apiName: "asset",
      displayName: "asset",
      pluralDisplayName: "asset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "ransomwatchIncidentOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "ransomwatchIncidentOntologyGovernedRecords",
      displayName: "ransomwatchIncidentOntologyGovernedRecords",
      pluralDisplayName: "ransomwatchIncidentOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRansomIncident,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "ransomwatchIncidentOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "ransomwatchIncidentOntologyDomainItems",
      displayName: "ransomwatchIncidentOntologyDomainItems",
      pluralDisplayName: "ransomwatchIncidentOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRansomIncident,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionDeclareRansomIncident = defineCreateObjectAction({
  objectType: objRansomIncident,
  apiName: "declare-ransom-incident",
  displayName: "Declare Ransom Incident",
  description: "Formally declares a new ransomware incident, setting severity and initial containment status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentTitle: reqStr(),
    severityLevel: reqInt(),
    declaredAt: reqTs(),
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
  description: "Increases the severity level of an existing ransom incident and triggers escalation workflows.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentTitle: reqStr(),
    severityLevel: reqInt(),
    declaredAt: reqTs(),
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
  description: "Isolates an affected asset from the network and revokes egress permissions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetName: reqStr(),
    assetType: reqStr(),
    isIsolated: reqBool(),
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
  description: "Activates a mitigation playbook against an active ransom incident.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    playbookName: reqStr(),
    isActive: reqBool(),
    activatedAt: reqTs(),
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
  description: "Marks a detection signal as a false positive and records the justification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalSource: reqStr(),
    detectedAt: reqTs(),
    confidenceScore: reqDbl(),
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
  description: "Verifies a recovery checkpoint confirming data integrity and restoration progress.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkpointLabel: reqStr(),
    isVerified: reqBool(),
    verifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
