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

export const objServiceCatalogueEntry = defineObject({
  apiName: "ServiceCatalogueEntry",
  displayName: "COFOG Service Catalogue Entry",
  pluralDisplayName: "COFOG Service Catalogue Entrys",
  description: "A single entry in the COFOG (Classification of the Functions of Government) service catalogue, representing a government service function mapped to ISIC Rev.5 code 8411.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cofogCode: str(),
    isicRev5Code: str(),
    serviceTitle: str(),
    serviceDescription: str(),
    catalogueStatus: str(),
    lastModifiedAt: ts(),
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

export const objWellBecomingLadder = defineObject({
  apiName: "WellBecomingLadder",
  displayName: "Well-Becoming Ladder",
  pluralDisplayName: "Well-Becoming Ladders",
  description: "A five-axis well-becoming scoring ladder used to assess and track organizational or individual growth trajectories within the Society6 framework.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    currentLevel: int(),
    axisScores: str(),
    assessmentDate: ts(),
    isPromotable: bool(),
    nextPromotionThreshold: dbl(),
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

export const objArtifactTree = defineObject({
  apiName: "ArtifactTree",
  displayName: "Artifact Tree",
  pluralDisplayName: "Artifact Trees",
  description: "A hierarchical tree of governed artifacts registered within the Society6 ontology, tracking provenance and validation state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    treeDepth: int(),
    registeredAt: ts(),
    statusLabel: str(),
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

export const objKotodamaRegistry = defineObject({
  apiName: "KotodamaRegistry",
  displayName: "Kotodama Registry",
  pluralDisplayName: "Kotodama Registrys",
  description: "Central registry of kotodama S-form concepts and their validation state, serving as the authoritative source for domain vocabulary.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conceptName: str(),
    registryVersion: str(),
    syncStatus: str(),
    lastSyncedAt: ts(),
    isActive: bool(),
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

export const objSociety6Actor = defineObject({
  apiName: "Society6Actor",
  displayName: "Society6 Actor",
  pluralDisplayName: "Society6 Actors",
  description: "An actor entity within the Society6 platform, representing a participant or operator with governance responsibilities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    actorRole: str(),
    deploymentIdentity: str(),
    accountCreatedAt: ts(),
    isActive: bool(),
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

export const objBecomingAxis = defineObject({
  apiName: "BecomingAxis",
  displayName: "Becoming Axis",
  pluralDisplayName: "Becoming Axises",
  description: "A single axis within the five-axis well-becoming scoring framework, defining a dimension of growth assessment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    axisName: str(),
    axisWeight: dbl(),
    scoringCriteria: str(),
    maxScore: int(),
    lastCalibratedAt: ts(),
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

export const linkCatalogueEntryBelongsToLadder = defineLink({
  apiName: "catalogueEntryBelongsToLadder",
  one: {
    object: objServiceCatalogueEntry,
    metadata: {
      apiName: "ladderAssessments",
      displayName: "ladderAssessments",
      pluralDisplayName: "ladderAssessments",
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

export const linkArtifactTreeContainsCatalogueEntry = defineLink({
  apiName: "artifactTreeContainsCatalogueEntry",
  one: {
    object: objArtifactTree,
    metadata: {
      apiName: "containedEntries",
      displayName: "containedEntries",
      pluralDisplayName: "containedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceCatalogueEntry,
    metadata: {
      apiName: "parentTree",
      displayName: "parentTree",
      pluralDisplayName: "parentTree",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotodamaRegistryDefinesBecomingAxis = defineLink({
  apiName: "kotodamaRegistryDefinesBecomingAxis",
  one: {
    object: objKotodamaRegistry,
    metadata: {
      apiName: "definedAxes",
      displayName: "definedAxes",
      pluralDisplayName: "definedAxes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBecomingAxis,
    metadata: {
      apiName: "definingRegistry",
      displayName: "definingRegistry",
      pluralDisplayName: "definingRegistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSociety6ActorManagesArtifactTree = defineLink({
  apiName: "society6ActorManagesArtifactTree",
  one: {
    object: objSociety6Actor,
    metadata: {
      apiName: "managedTrees",
      displayName: "managedTrees",
      pluralDisplayName: "managedTrees",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArtifactTree,
    metadata: {
      apiName: "managingActor",
      displayName: "managingActor",
      pluralDisplayName: "managingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWellBecomingLadderAssessesBecomingAxis = defineLink({
  apiName: "wellBecomingLadderAssessesBecomingAxis",
  one: {
    object: objWellBecomingLadder,
    metadata: {
      apiName: "assessedAxes",
      displayName: "assessedAxes",
      pluralDisplayName: "assessedAxes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBecomingAxis,
    metadata: {
      apiName: "assessingLadder",
      displayName: "assessingLadder",
      pluralDisplayName: "assessingLadder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "society6CogogWellBecomingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "society6CogogWellBecomingGovernedRecords",
      displayName: "society6CogogWellBecomingGovernedRecords",
      pluralDisplayName: "society6CogogWellBecomingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceCatalogueEntry,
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
  apiName: "society6CogogWellBecomingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "society6CogogWellBecomingDomainItems",
      displayName: "society6CogogWellBecomingDomainItems",
      pluralDisplayName: "society6CogogWellBecomingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceCatalogueEntry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterArtifactTree = defineCreateObjectAction({
  objectType: objArtifactTree,
  apiName: "register-artifact-tree",
  displayName: "Register Artifact Tree",
  description: "Registers a new artifact tree in the ontology with validation digest and execution mode configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    treeDepth: reqInt(),
    registeredAt: reqTs(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishCatalogueEntry = defineCreateObjectAction({
  objectType: objServiceCatalogueEntry,
  apiName: "publish-catalogue-entry",
  displayName: "Publish Catalogue Entry",
  description: "Transitions a COFOG service catalogue entry from draft or review status to published.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cofogCode: reqStr(),
    isicRev5Code: reqStr(),
    serviceTitle: reqStr(),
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
  description: "Advances the current level of a well-becoming ladder when composite score meets the promotion threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    currentLevel: reqInt(),
    axisScores: reqStr(),
    assessmentDate: reqTs(),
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
  displayName: "Assess Becoming Ladder",
  description: "Performs a new five-axis assessment of a well-becoming ladder, updating axis scores and promotion eligibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    currentLevel: reqInt(),
    axisScores: reqStr(),
    assessmentDate: reqTs(),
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
  description: "Synchronizes the kotodama registry with the TypeScript kotodama package to ensure concept consistency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    conceptName: reqStr(),
    registryVersion: reqStr(),
    syncStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
