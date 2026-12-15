import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CateringOrderRecord } from './CateringOrderRecord.js';
import type { SupplyOrder } from './SupplyOrder.js';
import type { FoodSafetyConcern } from './FoodSafetyConcern.js';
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

export namespace CateringEventSchedule {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'eventName'
    | 'executionMode'
    | 'governanceStatus'
    | 'phaseStatus'
    | 'serviceEnd'
    | 'serviceStart'
    | 'updatedAt'
    | 'validationDigest'
    | 'venueAddress';

  export interface Links {
    readonly parentOrder: $SingleLinkAccessor<CateringOrderRecord>;
    readonly safetyConcerns: FoodSafetyConcern.ObjectSet;
    readonly supplyOrders: SupplyOrder.ObjectSet;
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
     *   display name: 'EventName'
     */
    readonly eventName: $PropType['string'] | undefined;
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
     *   display name: 'PhaseStatus'
     */
    readonly phaseStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceEnd'
     */
    readonly serviceEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceStart'
     */
    readonly serviceStart: $PropType['timestamp'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VenueAddress'
     */
    readonly venueAddress: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CateringEventSchedule, CateringEventSchedule.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CateringEventSchedule.Props = keyof CateringEventSchedule.Props,
  > = $Osdk.Instance<CateringEventSchedule, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CateringEventSchedule.Props = keyof CateringEventSchedule.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CateringEventSchedule extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CateringEventSchedule';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CateringEventSchedule.ObjectSet;
    props: CateringEventSchedule.Props;
    linksType: CateringEventSchedule.Links;
    strictProps: CateringEventSchedule.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CateringEventSchedule';
    description: 'A scheduled catering event linked to a verified order, tracking timing, venue, and service-phase readiness.';
    displayName: 'Catering Event Schedule';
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
      parentOrder: $ObjectMetadata.Link<CateringOrderRecord, false>;
      safetyConcerns: $ObjectMetadata.Link<FoodSafetyConcern, true>;
      supplyOrders: $ObjectMetadata.Link<SupplyOrder, true>;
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
       *   display name: 'EventName'
       */
      eventName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'PhaseStatus'
       */
      phaseStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceEnd'
       */
      serviceEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceStart'
       */
      serviceStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VenueAddress'
       */
      venueAddress: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CateringEventSchedule';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CateringEventSchedule = {
  type: 'object',
  apiName: 'CateringEventSchedule',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CateringEventSchedule',
  },
} satisfies CateringEventSchedule & { internalDoNotUseMetadata: { rid: string } } as CateringEventSchedule;
