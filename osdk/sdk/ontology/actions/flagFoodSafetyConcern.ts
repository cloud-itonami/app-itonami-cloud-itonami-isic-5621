import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagFoodSafetyConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allergenExclusionRequired: {
      displayName: 'AllergenExclusionRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    concernType: {
      displayName: 'ConcernType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    flaggedAt: {
      displayName: 'FlaggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Flags a food-safety issue on an event or order, triggering governor escalation review under Wave 4 guardrails.
   */
  export interface Params {
    readonly allergenExclusionRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly concernType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flaggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved: ActionParam.PrimitiveType<'boolean'>;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a food-safety issue on an event or order, triggering governor escalation review under Wave 4 guardrails.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagFoodSafetyConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagFoodSafetyConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a food-safety issue on an event or order, triggering governor escalation review under Wave 4 guardrails.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [allergenExclusionRequired]
 * @param {ActionParam.PrimitiveType<"string">} concernType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [flaggedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isResolved
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagFoodSafetyConcern extends ActionDefinition<flagFoodSafetyConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagFoodSafetyConcern';
    description: 'Flags a food-safety issue on an event or order, triggering governor escalation review under Wave 4 guardrails.';
    displayName: 'Flag Food Safety Concern';
    modifiedEntities: {
      FoodSafetyConcern: {
        created: true;
        modified: false;
      };
    };
    parameters: flagFoodSafetyConcern.ParamsDefinition;
    rid: 'ri.action.flag-food-safety-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-food-safety-concern';

    signatures: flagFoodSafetyConcern.Signatures;
  };
  apiName: 'flagFoodSafetyConcern';
  type: 'action';
  unsanitizedApiName: 'flag-food-safety-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagFoodSafetyConcern: flagFoodSafetyConcern = {
  apiName: 'flagFoodSafetyConcern',
  type: 'action',
  unsanitizedApiName: 'flag-food-safety-concern',
  osdkMetadata: $osdkMetadata,
};
