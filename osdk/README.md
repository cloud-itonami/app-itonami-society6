<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-society6 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-society6-v1`
- **Display Name**: Society6 COFOG Service Catalogue & Well-Becoming Ladder
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `society6CogogWellBecomingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `society6CogogWellBecomingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ServiceCatalogueEntry` (PK: `entityId`) — A single entry in the COFOG (Classification of the Functions of Government) service catalogue, representing a government service function mapped to ISIC Rev.5 code 8411.
- `WellBecomingLadder` (PK: `entityId`) — A five-axis well-becoming scoring ladder used to assess and track organizational or individual growth trajectories within the Society6 framework.
- `ArtifactTree` (PK: `entityId`) — A hierarchical tree of governed artifacts registered within the Society6 ontology, tracking provenance and validation state.
- `KotodamaRegistry` (PK: `entityId`) — Central registry of kotodama S-form concepts and their validation state, serving as the authoritative source for domain vocabulary.
- `Society6Actor` (PK: `entityId`) — An actor entity within the Society6 platform, representing a participant or operator with governance responsibilities.
- `BecomingAxis` (PK: `entityId`) — A single axis within the five-axis well-becoming scoring framework, defining a dimension of growth assessment.
