export const REPO_FULL_NAME = "cloud-itonami/app-itonami-society6" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-society6-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.society6cogogwellbecoming" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSociety6" as const;
export const ONTOLOGY_DISPLAY_NAME = "Society6 COFOG Service Catalogue & Well-Becoming Ladder" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing COFOG government service catalogue entries, well-becoming ladder assessments, artifact trees, kotodama registries, and society actors within the Society6 platform." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "society6CogogWellBecomingToRepositoryAnchor",
    "fromObject": "ServiceCatalogueEntry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "society6CogogWellBecomingToCanonicalParent",
    "fromObject": "ServiceCatalogueEntry",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/society6-cogog-well-becoming-osdk/1" as const;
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
  "ArtifactTree": "entityId",
  "KotodamaRegistry": "entityId",
  "Society6Actor": "entityId",
  "BecomingAxis": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-artifact-tree": {
    "objectType": "ArtifactTree",
    "primaryKey": "entityId"
  },
  "publish-catalogue-entry": {
    "objectType": "ServiceCatalogueEntry",
    "primaryKey": "entityId"
  },
  "promote-ladder-level": {
    "objectType": "WellBecomingLadder",
    "primaryKey": "entityId"
  },
  "assess-becoming-ladder": {
    "objectType": "WellBecomingLadder",
    "primaryKey": "entityId"
  },
  "sync-kotodama-registry": {
    "objectType": "KotodamaRegistry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
