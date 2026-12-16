import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateMotionPanel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    animationType: {
      displayName: 'AnimationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    panelId: {
      displayName: 'PanelId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    panelTitle: {
      displayName: 'PanelTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
    zIndex: {
      displayName: 'ZIndex';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Sets the isActive property to true and prepares the panel for rendering with its assigned animation effects.
   */
  export interface Params {
    readonly animationType: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly panelId: ActionParam.PrimitiveType<'string'>;

    readonly panelTitle: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly zIndex?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the isActive property to true and prepares the panel for rendering with its assigned animation effects.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateMotionPanel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateMotionPanel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the isActive property to true and prepares the panel for rendering with its assigned animation effects.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} animationType
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} panelId
 * @param {ActionParam.PrimitiveType<"string">} panelTitle
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [zIndex]
 */
export interface activateMotionPanel extends ActionDefinition<activateMotionPanel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateMotionPanel';
    description: 'Sets the isActive property to true and prepares the panel for rendering with its assigned animation effects.';
    displayName: 'Activate Motion Panel';
    modifiedEntities: {
      MotionPanel: {
        created: true;
        modified: false;
      };
    };
    parameters: activateMotionPanel.ParamsDefinition;
    rid: 'ri.action.activate-motion-panel';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-motion-panel';

    signatures: activateMotionPanel.Signatures;
  };
  apiName: 'activateMotionPanel';
  type: 'action';
  unsanitizedApiName: 'activate-motion-panel';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateMotionPanel: activateMotionPanel = {
  apiName: 'activateMotionPanel',
  type: 'action',
  unsanitizedApiName: 'activate-motion-panel',
  osdkMetadata: $osdkMetadata,
};
