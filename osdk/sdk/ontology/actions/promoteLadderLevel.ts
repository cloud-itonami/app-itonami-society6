import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteLadderLevel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    axisCount: {
      displayName: 'AxisCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    compositeScore: {
      displayName: 'CompositeScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentLevel: {
      displayName: 'CurrentLevel';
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
    ladderName: {
      displayName: 'LadderName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastAssessed: {
      displayName: 'LastAssessed';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Advance the ladder to the next dan/kyu level if all non-blocking axes meet threshold.
   */
  export interface Params {
    readonly axisCount: ActionParam.PrimitiveType<'integer'>;

    readonly compositeScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentLevel: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ladderName: ActionParam.PrimitiveType<'string'>;

    readonly lastAssessed?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advance the ladder to the next dan/kyu level if all non-blocking axes meet threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteLadderLevel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteLadderLevel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advance the ladder to the next dan/kyu level if all non-blocking axes meet threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} axisCount
 * @param {ActionParam.PrimitiveType<"double">} [compositeScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentLevel
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ladderName
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAssessed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteLadderLevel extends ActionDefinition<promoteLadderLevel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteLadderLevel';
    description: 'Advance the ladder to the next dan/kyu level if all non-blocking axes meet threshold.';
    displayName: 'Promote Ladder Level';
    modifiedEntities: {
      WellBecomingLadder: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteLadderLevel.ParamsDefinition;
    rid: 'ri.action.promote-ladder-level';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-ladder-level';

    signatures: promoteLadderLevel.Signatures;
  };
  apiName: 'promoteLadderLevel';
  type: 'action';
  unsanitizedApiName: 'promote-ladder-level';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteLadderLevel: promoteLadderLevel = {
  apiName: 'promoteLadderLevel',
  type: 'action',
  unsanitizedApiName: 'promote-ladder-level',
  osdkMetadata: $osdkMetadata,
};
