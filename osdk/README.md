<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-ransomwatch — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-ransomwatch-v1`
- **Display Name**: RansomWatch Incident Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `ransomwatchIncidentOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `ransomwatchIncidentOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `RansomIncident` (PK: `entityId`) — A confirmed ransomware incident tracked from initial detection through containment and recovery.
- `DetectionSignal` (PK: `entityId`) — A security signal or alert that contributed to or triggered a ransom incident.
- `AffectedAsset` (PK: `entityId`) — A cloud or on-premises asset impacted by a ransomware incident.
- `ThreatActor` (PK: `entityId`) — An identified threat actor or ransomware group associated with an incident.
- `MitigationPlaybook` (PK: `entityId`) — A predefined response playbook activated during a ransomware incident.
- `RecoveryCheckpoint` (PK: `entityId`) — A verified recovery milestone confirming restoration progress for an affected asset or incident.
