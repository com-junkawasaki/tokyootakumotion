export const REPO_FULL_NAME = "com-junkawasaki/tokyootakumotion" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-tokyootakumotion-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.tokyootakumotion" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiTokyootakumotion" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tokyo Otaku Motion" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing visual assets, animation panels, and interactive motion effects within a web-based otaku-themed application platform." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "tokyootakumotionToRepositoryAnchor",
    "fromObject": "VisualAsset",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "tokyootakumotionToCanonicalParent",
    "fromObject": "VisualAsset",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 0 as const;
export const SDK_PACKAGE_NAME = "@itonami/tokyootakumotion-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VisualAsset": "entityId",
  "MotionPanel": "entityId",
  "AnimationEffect": "entityId",
  "SocialChannel": "entityId",
  "LeapMotionEvent": "entityId",
  "AppModule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-motion-panel": {
    "objectType": "MotionPanel",
    "primaryKey": "entityId"
  },
  "register-leap-event": {
    "objectType": "LeapMotionEvent",
    "primaryKey": "entityId"
  },
  "toggle-social-channel": {
    "objectType": "SocialChannel",
    "primaryKey": "entityId"
  },
  "update-visual-asset": {
    "objectType": "VisualAsset",
    "primaryKey": "entityId"
  },
  "reorder-app-module": {
    "objectType": "AppModule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
