import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AffectedAsset } from './AffectedAsset.js';
import type { ThreatActor } from './ThreatActor.js';
import type { MitigationPlaybook } from './MitigationPlaybook.js';
import type { DetectionSignal } from './DetectionSignal.js';
import type { RecoveryCheckpoint } from './RecoveryCheckpoint.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RansomIncident {
  export type PropertyKeys =
    | 'createdAt'
    | 'detectedAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'incidentCode'
    | 'isContained'
    | 'ransomDemandAmount'
    | 'severityLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly affectedAssets: AffectedAsset.ObjectSet;
    readonly attributedActors: ThreatActor.ObjectSet;
    readonly incident: $SingleLinkAccessor<RecoveryCheckpoint>;
    readonly signal: $SingleLinkAccessor<DetectionSignal>;
    readonly triggeredPlaybooks: MitigationPlaybook.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DetectedAt'
     */
    readonly detectedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IncidentCode'
     */
    readonly incidentCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsContained'
     */
    readonly isContained: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RansomDemandAmount'
     */
    readonly ransomDemandAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeverityLevel'
     */
    readonly severityLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RansomIncident, RansomIncident.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RansomIncident.Props = keyof RansomIncident.Props,
  > = $Osdk.Instance<RansomIncident, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RansomIncident.Props = keyof RansomIncident.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RansomIncident extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RansomIncident';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RansomIncident.ObjectSet;
    props: RansomIncident.Props;
    linksType: RansomIncident.Links;
    strictProps: RansomIncident.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RansomIncident';
    description: 'A confirmed ransomware incident affecting one or more assets in the monitored environment.';
    displayName: 'Ransom Incident';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      affectedAssets: $ObjectMetadata.Link<AffectedAsset, true>;
      attributedActors: $ObjectMetadata.Link<ThreatActor, true>;
      incident: $ObjectMetadata.Link<RecoveryCheckpoint, false>;
      signal: $ObjectMetadata.Link<DetectionSignal, false>;
      triggeredPlaybooks: $ObjectMetadata.Link<MitigationPlaybook, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DetectedAt'
       */
      detectedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IncidentCode'
       */
      incidentCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsContained'
       */
      isContained: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RansomDemandAmount'
       */
      ransomDemandAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeverityLevel'
       */
      severityLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RansomIncident';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RansomIncident = {
  type: 'object',
  apiName: 'RansomIncident',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RansomIncident',
  },
} satisfies RansomIncident & { internalDoNotUseMetadata: { rid: string } } as RansomIncident;
