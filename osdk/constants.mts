export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ransomwatch" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ransomwatch-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ransomwatchincidentontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRansomwatch" as const;
export const ONTOLOGY_DISPLAY_NAME = "RansomWatch Incident Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking ransomware incidents, affected assets, threat actors, and mitigation workflows within the RansomWatch platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ransomwatch-incident-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RansomIncident": "entityId",
  "AffectedAsset": "entityId",
  "ThreatActor": "entityId",
  "MitigationPlaybook": "entityId",
  "DetectionSignal": "entityId",
  "RecoveryCheckpoint": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "declare-ransom-incident": {
    "objectType": "RansomIncident",
    "primaryKey": "entityId"
  },
  "escalate-incident-severity": {
    "objectType": "RansomIncident",
    "primaryKey": "entityId"
  },
  "contain-affected-asset": {
    "objectType": "AffectedAsset",
    "primaryKey": "entityId"
  },
  "activate-mitigation-playbook": {
    "objectType": "MitigationPlaybook",
    "primaryKey": "entityId"
  },
  "verify-recovery-checkpoint": {
    "objectType": "RecoveryCheckpoint",
    "primaryKey": "entityId"
  },
  "flag-false-positive-signal": {
    "objectType": "DetectionSignal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
