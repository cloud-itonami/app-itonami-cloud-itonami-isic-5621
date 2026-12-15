import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordGovernorDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    decisionOutcome: {
      displayName: 'DecisionOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governorPhase: {
      displayName: 'GovernorPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEscalationGate: {
      displayName: 'IsEscalationGate';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    trustScore: {
      displayName: 'TrustScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Records the outcome of a governor evaluation (commit, hold, or escalate) after the full proposal-advise-govern-decide pipeline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorPhase: ActionParam.PrimitiveType<'string'>;

    readonly isEscalationGate?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly trustScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the outcome of a governor evaluation (commit, hold, or escalate) after the full proposal-advise-govern-decide pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordGovernorDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordGovernorDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the outcome of a governor evaluation (commit, hold, or escalate) after the full proposal-advise-govern-decide pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decidedAt]
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorPhase
 * @param {ActionParam.PrimitiveType<"boolean">} [isEscalationGate]
 * @param {ActionParam.PrimitiveType<"double">} trustScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordGovernorDecision extends ActionDefinition<recordGovernorDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordGovernorDecision';
    description: 'Records the outcome of a governor evaluation (commit, hold, or escalate) after the full proposal-advise-govern-decide pipeline.';
    displayName: 'Record Governor Decision';
    modifiedEntities: {
      GovernorDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: recordGovernorDecision.ParamsDefinition;
    rid: 'ri.action.record-governor-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-governor-decision';

    signatures: recordGovernorDecision.Signatures;
  };
  apiName: 'recordGovernorDecision';
  type: 'action';
  unsanitizedApiName: 'record-governor-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordGovernorDecision: recordGovernorDecision = {
  apiName: 'recordGovernorDecision',
  type: 'action',
  unsanitizedApiName: 'record-governor-decision',
  osdkMetadata: $osdkMetadata,
};
