import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVisualAsset = defineObject({
  apiName: "VisualAsset",
  displayName: "Visual Asset",
  pluralDisplayName: "Visual Assets",
  description: "A static or animated image resource used in the application interface, including backgrounds and icons.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetPath: str(),
    assetCategory: str(),
    fileFormat: str(),
    isAnimated: bool(),
    lastModified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMotionPanel = defineObject({
  apiName: "MotionPanel",
  displayName: "Motion Panel",
  pluralDisplayName: "Motion Panels",
  description: "An interactive UI panel that displays animated content driven by the Famous framework.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    panelId: str(),
    panelTitle: str(),
    animationType: str(),
    isActive: bool(),
    zIndex: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimationEffect = defineObject({
  apiName: "AnimationEffect",
  displayName: "Animation Effect",
  pluralDisplayName: "Animation Effects",
  description: "A named motion effect definition that can be applied to panels and visual elements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    effectName: str(),
    effectIcon: str(),
    durationMs: int(),
    isLooping: bool(),
    createdDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialChannel = defineObject({
  apiName: "SocialChannel",
  displayName: "Social Channel",
  pluralDisplayName: "Social Channels",
  description: "An external social media or communication channel linked from the application interface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    channelName: str(),
    channelUrl: str(),
    channelIcon: str(),
    isEnabled: bool(),
    lastSynced: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLeapMotionEvent = defineObject({
  apiName: "LeapMotionEvent",
  displayName: "Leap Motion Event",
  pluralDisplayName: "Leap Motion Events",
  description: "An event captured from Leap Motion sensor input used to trigger interactive animations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    gestureConfidence: dbl(),
    triggeredEffect: str(),
    isProcessed: bool(),
    eventTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppModule = defineObject({
  apiName: "AppModule",
  displayName: "Application Module",
  pluralDisplayName: "Application Modules",
  description: "A JavaScript module or library used within the application runtime.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    modulePath: str(),
    isExternalLib: bool(),
    loadOrder: int(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPanelUsesEffect = defineLink({
  apiName: "panelUsesEffect",
  one: {
    object: objMotionPanel,
    metadata: {
      apiName: "appliedEffects",
      displayName: "appliedEffects",
      pluralDisplayName: "appliedEffects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimationEffect,
    metadata: {
      apiName: "usedByPanels",
      displayName: "usedByPanels",
      pluralDisplayName: "usedByPanels",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEffectTriggeredByEvent = defineLink({
  apiName: "effectTriggeredByEvent",
  one: {
    object: objLeapMotionEvent,
    metadata: {
      apiName: "triggeredEffects",
      displayName: "triggeredEffects",
      pluralDisplayName: "triggeredEffects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimationEffect,
    metadata: {
      apiName: "triggeringEvents",
      displayName: "triggeringEvents",
      pluralDisplayName: "triggeringEvents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChannelLinkedToPanel = defineLink({
  apiName: "channelLinkedToPanel",
  one: {
    object: objSocialChannel,
    metadata: {
      apiName: "linkedPanels",
      displayName: "linkedPanels",
      pluralDisplayName: "linkedPanels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMotionPanel,
    metadata: {
      apiName: "sourceChannel",
      displayName: "sourceChannel",
      pluralDisplayName: "sourceChannel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModuleSupportsPanel = defineLink({
  apiName: "moduleSupportsPanel",
  one: {
    object: objAppModule,
    metadata: {
      apiName: "supportedPanels",
      displayName: "supportedPanels",
      pluralDisplayName: "supportedPanels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMotionPanel,
    metadata: {
      apiName: "supportingModule",
      displayName: "supportingModule",
      pluralDisplayName: "supportingModule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssetReferencedByEffect = defineLink({
  apiName: "assetReferencedByEffect",
  one: {
    object: objVisualAsset,
    metadata: {
      apiName: "referencingEffects",
      displayName: "referencingEffects",
      pluralDisplayName: "referencingEffects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimationEffect,
    metadata: {
      apiName: "sourceAsset",
      displayName: "sourceAsset",
      pluralDisplayName: "sourceAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "tokyootakumotionToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tokyootakumotionGovernedRecords",
      displayName: "tokyootakumotionGovernedRecords",
      pluralDisplayName: "tokyootakumotionGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVisualAsset,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "tokyootakumotionToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tokyootakumotionDomainItems",
      displayName: "tokyootakumotionDomainItems",
      pluralDisplayName: "tokyootakumotionDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVisualAsset,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateMotionPanel = defineCreateObjectAction({
  objectType: objMotionPanel,
  apiName: "activate-motion-panel",
  displayName: "Activate Motion Panel",
  description: "Sets the isActive property to true and prepares the panel for rendering with its assigned animation effects.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    panelId: reqStr(),
    panelTitle: reqStr(),
    animationType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterLeapEvent = defineCreateObjectAction({
  objectType: objLeapMotionEvent,
  apiName: "register-leap-event",
  displayName: "Register Leap Event",
  description: "Records a new motion event from the Leap Motion sensor and associates it with a triggered animation effect.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    gestureConfidence: reqDbl(),
    triggeredEffect: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionToggleSocialChannel = defineCreateObjectAction({
  objectType: objSocialChannel,
  apiName: "toggle-social-channel",
  displayName: "Toggle Social Channel",
  description: "Enables or disables a social channel link based on the isEnabled property.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    channelName: reqStr(),
    channelUrl: reqStr(),
    channelIcon: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateVisualAsset = defineCreateObjectAction({
  objectType: objVisualAsset,
  apiName: "update-visual-asset",
  displayName: "Update Visual Asset",
  description: "Updates the file path, format, or animated status of a visual asset resource.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetPath: reqStr(),
    assetCategory: reqStr(),
    fileFormat: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReorderAppModule = defineCreateObjectAction({
  objectType: objAppModule,
  apiName: "reorder-app-module",
  displayName: "Reorder App Module",
  description: "Adjusts the loadOrder of an application module to control initialization sequence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    modulePath: reqStr(),
    isExternalLib: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
