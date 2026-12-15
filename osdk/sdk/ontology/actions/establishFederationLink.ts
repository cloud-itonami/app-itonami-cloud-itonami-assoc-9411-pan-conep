import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace establishFederationLink {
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
    isCrossReferenced: {
      displayName: 'IsCrossReferenced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    linkDate: {
      displayName: 'LinkDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    linkType: {
      displayName: 'LinkType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceCatalog: {
      displayName: 'SourceCatalog';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetCatalog: {
      displayName: 'TargetCatalog';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Create a cross-reference link between CoNEP catalog entries and a sibling national association catalog.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCrossReferenced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly linkDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly linkType: ActionParam.PrimitiveType<'string'>;

    readonly sourceCatalog: ActionParam.PrimitiveType<'string'>;

    readonly targetCatalog: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a cross-reference link between CoNEP catalog entries and a sibling national association catalog.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: establishFederationLink.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<establishFederationLink.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a cross-reference link between CoNEP catalog entries and a sibling national association catalog.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCrossReferenced]
 * @param {ActionParam.PrimitiveType<"timestamp">} [linkDate]
 * @param {ActionParam.PrimitiveType<"string">} linkType
 * @param {ActionParam.PrimitiveType<"string">} sourceCatalog
 * @param {ActionParam.PrimitiveType<"string">} targetCatalog
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface establishFederationLink extends ActionDefinition<establishFederationLink.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'establishFederationLink';
    description: 'Create a cross-reference link between CoNEP catalog entries and a sibling national association catalog.';
    displayName: 'Establish Federation Link';
    modifiedEntities: {
      ConepFederationLink: {
        created: true;
        modified: false;
      };
    };
    parameters: establishFederationLink.ParamsDefinition;
    rid: 'ri.action.establish-federation-link';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'establish-federation-link';

    signatures: establishFederationLink.Signatures;
  };
  apiName: 'establishFederationLink';
  type: 'action';
  unsanitizedApiName: 'establish-federation-link';
  osdkMetadata: typeof $osdkMetadata;
}

export const establishFederationLink: establishFederationLink = {
  apiName: 'establishFederationLink',
  type: 'action',
  unsanitizedApiName: 'establish-federation-link',
  osdkMetadata: $osdkMetadata,
};
