import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ConepComplianceObligation } from './ConepComplianceObligation.js';
import type { ConepFederationLink } from './ConepFederationLink.js';
import type { ConepMemberOrganization } from './ConepMemberOrganization.js';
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

export namespace ConepRuleCatalogEntry {
  export type PropertyKeys =
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isicCode'
    | 'ruleCategory'
    | 'ruleCode'
    | 'ruleTitle'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly federationLink: $SingleLinkAccessor<ConepFederationLink>;
    readonly memberOrganization: $SingleLinkAccessor<ConepMemberOrganization>;
    readonly obligations: ConepComplianceObligation.ObjectSet;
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
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsicCode'
     */
    readonly isicCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleCategory'
     */
    readonly ruleCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleCode'
     */
    readonly ruleCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleTitle'
     */
    readonly ruleTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ConepRuleCatalogEntry, ConepRuleCatalogEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConepRuleCatalogEntry.Props = keyof ConepRuleCatalogEntry.Props,
  > = $Osdk.Instance<ConepRuleCatalogEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConepRuleCatalogEntry.Props = keyof ConepRuleCatalogEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ConepRuleCatalogEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ConepRuleCatalogEntry';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ConepRuleCatalogEntry.ObjectSet;
    props: ConepRuleCatalogEntry.Props;
    linksType: ConepRuleCatalogEntry.Links;
    strictProps: ConepRuleCatalogEntry.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ConepRuleCatalogEntry';
    description: 'A single self-regulatory rule or norm published by CoNEP, indexed by ISIC 9411 activity code and cataloged for compliance transparency.';
    displayName: 'CONEP Rule Catalog Entry';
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
      federationLink: $ObjectMetadata.Link<ConepFederationLink, false>;
      memberOrganization: $ObjectMetadata.Link<ConepMemberOrganization, false>;
      obligations: $ObjectMetadata.Link<ConepComplianceObligation, true>;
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
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsicCode'
       */
      isicCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleCategory'
       */
      ruleCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleCode'
       */
      ruleCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleTitle'
       */
      ruleTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ConepRuleCatalogEntry';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ConepRuleCatalogEntry = {
  type: 'object',
  apiName: 'ConepRuleCatalogEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ConepRuleCatalogEntry',
  },
} satisfies ConepRuleCatalogEntry & { internalDoNotUseMetadata: { rid: string } } as ConepRuleCatalogEntry;
