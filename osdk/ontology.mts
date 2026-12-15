import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-society6 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objServiceCatalogueEntry = defineObject({
  apiName: "ServiceCatalogueEntry",
  displayName: "COFOG Service Catalogue Entry",
  pluralDisplayName: "COFOG Service Catalogue Entrys",
  description: "A single government service classified under the UN COFOG taxonomy, registered in the Society6 catalogue.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cofogCode: str(),
    serviceTitle: str(),
    isicRev5Code: str(),
    serviceDescription: str(),
    catalogueStatus: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWellBecomingLadder = defineObject({
  apiName: "WellBecomingLadder",
  displayName: "Well-Becoming Ladder",
  pluralDisplayName: "Well-Becoming Ladders",
  description: "A five-axis well-becoming score ladder that tracks organizational or individual growth through defined dan/kyu levels.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ladderName: str(),
    axisCount: int(),
    currentLevel: str(),
    compositeScore: dbl(),
    lastAssessed: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBecomingAxis = defineObject({
  apiName: "BecomingAxis",
  displayName: "Well-Becoming Axis",
  pluralDisplayName: "Well-Becoming Axises",
  description: "One of the five scoring axes within a well-becoming ladder, each with its own score and narrative.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    axisName: str(),
    axisScore: dbl(),
    axisWeight: dbl(),
    narrative: str(),
    isBlocking: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSociety6Actor = defineObject({
  apiName: "Society6Actor",
  displayName: "Society6 Actor",
  pluralDisplayName: "Society6 Actors",
  description: "An actor entity within the cloud-itonami platform that owns or operates Society6 resources.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorHandle: str(),
    displayName: str(),
    deploymentIdentity: str(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArtifactTree = defineObject({
  apiName: "ArtifactTree",
  displayName: "Artifact Tree",
  pluralDisplayName: "Artifact Trees",
  description: "A logical tree within the repository containing source files, tests, and build artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    treePath: str(),
    language: str(),
    isExecutable: bool(),
    testCount: int(),
    lastMigration: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaRegistry = defineObject({
  apiName: "KotodamaRegistry",
  displayName: "Kotodama Registry",
  pluralDisplayName: "Kotodama Registrys",
  description: "The Kotodama S-form registry that maps COFOG catalogue entries and well-becoming scores to typed ontology objects.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registryVersion: str(),
    schemaHash: str(),
    entryCount: int(),
    lastSynced: ts(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCatalogueEntryBelongsToLadder = defineLink({
  apiName: "catalogueEntryBelongsToLadder",
  one: {
    object: objServiceCatalogueEntry,
    metadata: {
      apiName: "ladder",
      displayName: "ladder",
      pluralDisplayName: "ladder",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWellBecomingLadder,
    metadata: {
      apiName: "catalogueEntries",
      displayName: "catalogueEntries",
      pluralDisplayName: "catalogueEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLadderContainsAxis = defineLink({
  apiName: "ladderContainsAxis",
  one: {
    object: objWellBecomingLadder,
    metadata: {
      apiName: "ladder",
      displayName: "ladder",
      pluralDisplayName: "ladder",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBecomingAxis,
    metadata: {
      apiName: "axes",
      displayName: "axes",
      pluralDisplayName: "axes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorOwnsCatalogue = defineLink({
  apiName: "actorOwnsCatalogue",
  one: {
    object: objSociety6Actor,
    metadata: {
      apiName: "owner",
      displayName: "owner",
      pluralDisplayName: "owner",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceCatalogueEntry,
    metadata: {
      apiName: "ownedEntries",
      displayName: "ownedEntries",
      pluralDisplayName: "ownedEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorMaintainsTree = defineLink({
  apiName: "actorMaintainsTree",
  one: {
    object: objSociety6Actor,
    metadata: {
      apiName: "maintainer",
      displayName: "maintainer",
      pluralDisplayName: "maintainer",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArtifactTree,
    metadata: {
      apiName: "maintainedTrees",
      displayName: "maintainedTrees",
      pluralDisplayName: "maintainedTrees",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryTracksEntry = defineLink({
  apiName: "registryTracksEntry",
  one: {
    object: objKotodamaRegistry,
    metadata: {
      apiName: "registry",
      displayName: "registry",
      pluralDisplayName: "registry",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceCatalogueEntry,
    metadata: {
      apiName: "trackedEntries",
      displayName: "trackedEntries",
      pluralDisplayName: "trackedEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishCatalogueEntry = defineCreateObjectAction({
  objectType: objServiceCatalogueEntry,
  apiName: "publish-catalogue-entry",
  displayName: "Publish Catalogue Entry",
  description: "Transition a draft catalogue entry to published status, making it visible in the Society6 service catalogue.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cofogCode: reqStr(),
    serviceTitle: reqStr(),
    isicRev5Code: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessBecomingLadder = defineCreateObjectAction({
  objectType: objWellBecomingLadder,
  apiName: "assess-becoming-ladder",
  displayName: "Assess Well-Becoming Ladder",
  description: "Run a full five-axis assessment, updating axis scores and the composite well-becoming score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ladderName: reqStr(),
    axisCount: reqInt(),
    currentLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteLadderLevel = defineCreateObjectAction({
  objectType: objWellBecomingLadder,
  apiName: "promote-ladder-level",
  displayName: "Promote Ladder Level",
  description: "Advance the ladder to the next dan/kyu level if all non-blocking axes meet threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ladderName: reqStr(),
    axisCount: reqInt(),
    currentLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterArtifactTree = defineCreateObjectAction({
  objectType: objArtifactTree,
  apiName: "register-artifact-tree",
  displayName: "Register Artifact Tree",
  description: "Register a new artifact tree in the ontology with language, executability, and test metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    treePath: reqStr(),
    language: reqStr(),
    isExecutable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncKotodamaRegistry = defineCreateObjectAction({
  objectType: objKotodamaRegistry,
  apiName: "sync-kotodama-registry",
  displayName: "Sync Kotodama Registry",
  description: "Synchronize the Kotodama S-form registry with the current state of catalogue entries and ladder assessments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registryVersion: reqStr(),
    schemaHash: reqStr(),
    entryCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
