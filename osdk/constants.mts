export const REPO_FULL_NAME = "cloud-itonami/app-itonami-society6" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-society6-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.society6cofogwellbecoming" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSociety6" as const;
export const ONTOLOGY_DISPLAY_NAME = "Society6 COFOG Service Catalogue & Well-Becoming Ladder" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Society6 government service catalogue (COFOG classification) and the five-axis well-becoming score ladder used across the cloud-itonami platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/society6-cofog-well-becoming-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServiceCatalogueEntry": "entityId",
  "WellBecomingLadder": "entityId",
  "BecomingAxis": "entityId",
  "Society6Actor": "entityId",
  "ArtifactTree": "entityId",
  "KotodamaRegistry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-catalogue-entry": {
    "objectType": "ServiceCatalogueEntry",
    "primaryKey": "entityId"
  },
  "assess-becoming-ladder": {
    "objectType": "WellBecomingLadder",
    "primaryKey": "entityId"
  },
  "promote-ladder-level": {
    "objectType": "WellBecomingLadder",
    "primaryKey": "entityId"
  },
  "register-artifact-tree": {
    "objectType": "ArtifactTree",
    "primaryKey": "entityId"
  },
  "sync-kotodama-registry": {
    "objectType": "KotodamaRegistry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
