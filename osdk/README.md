<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/tokyootakumotion — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-tokyootakumotion-v1`
- **Display Name**: Tokyo Otaku Motion
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tokyootakumotionToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tokyootakumotionToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 0 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `VisualAsset` (PK: `entityId`) — A static or animated image resource used in the application interface, including backgrounds and icons.
- `MotionPanel` (PK: `entityId`) — An interactive UI panel that displays animated content driven by the Famous framework.
- `AnimationEffect` (PK: `entityId`) — A named motion effect definition that can be applied to panels and visual elements.
- `SocialChannel` (PK: `entityId`) — An external social media or communication channel linked from the application interface.
- `LeapMotionEvent` (PK: `entityId`) — An event captured from Leap Motion sensor input used to trigger interactive animations.
- `AppModule` (PK: `entityId`) — A JavaScript module or library used within the application runtime.
