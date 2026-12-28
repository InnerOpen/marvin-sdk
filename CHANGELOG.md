## [8.2.1](https://github.com/InnerOpen/marvin-sdk/compare/v8.2.0...v8.2.1) (2026-12-28)


### Bug Fixes

* **platform:** submitForm posts the field values themselves ([#55](https://github.com/InnerOpen/marvin-sdk/issues/55)) ([c2f0d25](https://github.com/InnerOpen/marvin-sdk/commit/c2f0d25cadf2c71e81de95037060cbd37b7b77b5))

# [8.2.0](https://github.com/InnerOpen/marvin-sdk/compare/v8.1.0...v8.2.0) (2026-12-24)


### Features

* site sign-in pass-on call in the generated schema ([#53](https://github.com/InnerOpen/marvin-sdk/issues/53)) ([2b4d637](https://github.com/InnerOpen/marvin-sdk/commit/2b4d637cf89fdca88bbaf4e9d24bc5f73285548a))

# [8.1.0](https://github.com/InnerOpen/marvin-sdk/compare/v8.0.0...v8.1.0) (2026-12-23)


### Features

* **types:** site users, the kinds a site lets a person keep (GET /my/types) ([#52](https://github.com/InnerOpen/marvin-sdk/issues/52)) ([99c3cf3](https://github.com/InnerOpen/marvin-sdk/commit/99c3cf338aaf7b42eef63625ada32a6a26e77427))

# [8.0.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.20.0...v8.0.0) (2026-12-15)


### Code Refactoring

* drop the legacy Forms management API ([8138082](https://github.com/InnerOpen/marvin-sdk/commit/8138082120b20448ba848d449b1852384129c797))


### BREAKING CHANGES

* FormsModule loses list, get, create, update, delete and
getSubmissions, and the PlatformFormCreate and PlatformFormUpdate types are
gone. getPublishedForm and submitForm stay; PlatformForm and
PlatformFormSubmission are now the published definition and the submit
response.

# [7.20.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.19.0...v7.20.0) (2026-11-09)


### Features

* asset content endpoint types (InnerOpen/marvin[#127](https://github.com/InnerOpen/marvin-sdk/issues/127)): GET /api/platform/assets/{id}/content ([#17](https://github.com/InnerOpen/marvin-sdk/issues/17)) ([74d86d1](https://github.com/InnerOpen/marvin-sdk/commit/74d86d1df746d5dadd78c5b3db9dbec16c5733e3))

# [7.19.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.18.0...v7.19.0) (2026-11-09)


### Features

* views list takes spine_type and include=definition (InnerOpen/marvin[#117](https://github.com/InnerOpen/marvin-sdk/issues/117)) ([#16](https://github.com/InnerOpen/marvin-sdk/issues/16)) ([f81e097](https://github.com/InnerOpen/marvin-sdk/commit/f81e0974d05009d78d90f8cf250e3bd9c9d99a2c))

# [7.18.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.17.0...v7.18.0) (2026-11-08)


### Features

* views API types (a view of an entry a package brings: GET /groups/views, /groups/views/{slug}; PackageRead.views) ([#15](https://github.com/InnerOpen/marvin-sdk/issues/15)) ([bb07cc3](https://github.com/InnerOpen/marvin-sdk/commit/bb07cc36be2c33bb1c447dcaf86c3b29ff14fa14))

# [7.17.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.16.0...v7.17.0) (2026-11-07)


### Features

* wizards API types (guided setups a package brings) ([#14](https://github.com/InnerOpen/marvin-sdk/issues/14)) ([a267263](https://github.com/InnerOpen/marvin-sdk/commit/a2672630aff6f17554af92f1961359b0821786df))

# [7.16.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.15.0...v7.16.0) (2026-11-04)


### Features

* a collection reads which package installed it (sourcePackage) ([#7](https://github.com/InnerOpen/marvin-sdk/issues/7)) ([7d2aea6](https://github.com/InnerOpen/marvin-sdk/commit/7d2aea62f3b09bfb88ebe16dfec2d1939bf94608))

# [7.15.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.14.0...v7.15.0) (2026-11-04)


### Features

* **types:** BlueprintApplyResult.fits ([#5](https://github.com/InnerOpen/marvin-sdk/issues/5)) ([e71c76b](https://github.com/InnerOpen/marvin-sdk/commit/e71c76b3a709dfa9a0bf57edea92df9d2208bfac))

# [7.14.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.13.0...v7.14.0) (2026-11-04)


### Features

* **schema:** packages: /groups/packages (list, preview, install, export, download, enable, remove); workflows report sourcePackage ([bcb63d5](https://github.com/InnerOpen/marvin-sdk/commit/bcb63d561b65a22dd2268e7d60e30ea98ef0ce01))

# [7.13.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.12.0...v7.13.0) (2026-11-03)


### Features

* **schema:** personal API tokens can be pinned to a workspace (groupId); entry types report lockedReason ([34388dd](https://github.com/InnerOpen/marvin-sdk/commit/34388dd6f258bc4119e2567ca9fe8f60d6efd74d))

# [7.12.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.11.0...v7.12.0) (2026-10-21)


### Features

* **types:** workflow last run and attention, automation attention summary, integration footprint, removed-integration delete, outgoing webhook source, event sender kinds ([852beab](https://github.com/InnerOpen/marvin-sdk/commit/852beab3829d8cf4aedf0978baf74f34d314a317))

# [7.11.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.10.0...v7.11.0) (2026-10-21)


### Features

* **types:** Playbooks (list, import, GitHub import, export, uses) and agent Playbook settings ([506c50e](https://github.com/InnerOpen/marvin-sdk/commit/506c50ed12658b1da58e04389600a1c178f32f14))

# [7.10.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.9.0...v7.10.0) (2026-10-20)


### Features

* **types:** include_dismissed covers in-flight hand-offs too ([10b04e4](https://github.com/InnerOpen/marvin-sdk/commit/10b04e464b085618048328d14aa8cccc0f99213e))

# [7.9.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.8.0...v7.9.0) (2026-10-20)


### Features

* **types:** Automation results (list, summary, one, retry, dismiss) and the dashboard's results counts ([c107162](https://github.com/InnerOpen/marvin-sdk/commit/c107162a7d243bb4e99282d45fc0cf920b532f62))

# [7.8.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.7.0...v7.8.0) (2026-10-20)


### Features

* **types:** a subscriber's archivedInMarvin ([5fa36b4](https://github.com/InnerOpen/marvin-sdk/commit/5fa36b4c2fb5448ee67ce8f724ade7636cf8e31b))

# [7.7.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.6.0...v7.7.0) (2026-10-20)


### Features

* **types:** Audience subscribers and the signup counts ([5fc56dd](https://github.com/InnerOpen/marvin-sdk/commit/5fc56dd149bdfc2f454083a20ae6152c2e20cf9d))

# [7.6.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.5.1...v7.6.0) (2026-10-20)


### Features

* **types:** Audience — form submissions ([59f6936](https://github.com/InnerOpen/marvin-sdk/commit/59f6936fea592db34027f4f7564dd64aceeb58fa))

## [7.5.1](https://github.com/InnerOpen/marvin-sdk/compare/v7.5.0...v7.5.1) (2026-10-20)


### Bug Fixes

* **types:** rules no longer carry legacy ([37d5d25](https://github.com/InnerOpen/marvin-sdk/commit/37d5d25f1180cf95797588ea11432e08cf87098f))

# [7.5.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.4.0...v7.5.0) (2026-10-20)


### Features

* **types:** Social as its own space ([d35f3cd](https://github.com/InnerOpen/marvin-sdk/commit/d35f3cd16b1c11b65b8d1d14d67d36da91efb441))

# [7.4.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.3.1...v7.4.0) (2026-10-20)


### Features

* **types:** the Social inbox ([a69a4d3](https://github.com/InnerOpen/marvin-sdk/commit/a69a4d3736af739dadc9e212ab4b33101e6d7fa4))

## [7.3.1](https://github.com/InnerOpen/marvin-sdk/compare/v7.3.0...v7.3.1) (2026-10-19)


### Bug Fixes

* **auth:** resetPassword sends what the API takes ([74fb479](https://github.com/InnerOpen/marvin-sdk/commit/74fb47963eb6faa338fb12d424202a9257fd1b44))

# [7.3.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.2.0...v7.3.0) (2026-10-19)


### Features

* **types:** workspace email branding ([1b80756](https://github.com/InnerOpen/marvin-sdk/commit/1b807567955166b5b6a6e484cf7bc9d00734863b))

# [7.2.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.1.0...v7.2.0) (2026-10-19)


### Features

* **types:** Admin features status (effective state and source) ([9248ef4](https://github.com/InnerOpen/marvin-sdk/commit/9248ef48a9e89e615e53f72222ba5a88100e20da))

# [7.1.0](https://github.com/InnerOpen/marvin-sdk/compare/v7.0.0...v7.1.0) (2026-10-19)


### Features

* **platform:** workspaces.delete accepts confirmName and skipBackup ([04a7b7a](https://github.com/InnerOpen/marvin-sdk/commit/04a7b7ac5f351d2defce5a40bb62262b946fa8ce))

# [7.0.0](https://github.com/InnerOpen/marvin-sdk/compare/v6.2.0...v7.0.0) (2026-10-19)


### Features

* **types:** regenerate — platform SMTP/alert channels, no-workspace users, retired platform workspace, SQLite ([2c96429](https://github.com/InnerOpen/marvin-sdk/commit/2c96429f51cb54a24d6a6f9af344c15deeafafed))


### BREAKING CHANGES

* **types:** `Workspace.isPlatform` and `AdminAboutInfo.defaultGroup` are gone (the platform workspace
marker was retired); `StartupInfo.default_group` removed.

# [6.2.0](https://github.com/InnerOpen/marvin-sdk/compare/v6.1.0...v6.2.0) (2026-10-19)


### Features

* **types:** regenerate — entry snapshots, form submission reads, agent hand-off, idempotency keys, field change diffs ([2b2c293](https://github.com/InnerOpen/marvin-sdk/commit/2b2c2936aa6218e3c812d160fa10a3df48aaf2d4))

# [6.1.0](https://github.com/InnerOpen/marvin-sdk/compare/v6.0.0...v6.1.0) (2026-10-18)


### Features

* **collections:** list() takes limit and offset ([2098fa6](https://github.com/InnerOpen/marvin-sdk/commit/2098fa60f9fda18c2a3c989998bc264f8af03af3))
* **types:** the agent request's greeting (the line the bubble showed) ([dda430e](https://github.com/InnerOpen/marvin-sdk/commit/dda430e5c04abce2499e2eb01fc9baffa4bc2c3f))

# [6.0.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.29.0...v6.0.0) (2026-10-18)


### Features

* drop publishing client assets/resources listing methods ([2a5cd72](https://github.com/InnerOpen/marvin-sdk/commit/2a5cd72b4feaa1a980871572da2d7ef94c0a2a82))
* remove the publishing AssetsModule ([b59deca](https://github.com/InnerOpen/marvin-sdk/commit/b59decaf5b52659e27b59364b6409027a8ef5acd))
* **types:** regenerate from Marvin develop — embeddings, plugin updates, custom events, new workflow steps ([a0f288d](https://github.com/InnerOpen/marvin-sdk/commit/a0f288daca6f9d78d0412ee264d7f36ce0b9958e))


### BREAKING CHANGES

* workspace.assets, marvin.assets and assets.download(slug) are removed from the
publishing client. Use the public asset URLs on entry.assets instead.
* the publishing client no longer has assets.list/get/images/videos/documents,
resources.*, resource(), getAssets(), getResources(), getResource() or getResourceEntries().
Read assets and resources from entry.assets / entry.resources; use assets.download(slug) for files.

# [5.29.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.28.1...v5.29.0) (2026-10-17)


### Features

* **types:** AI provider logos again (hasLogo, GET /api/ai/provider-types/{slug}/logo) ([30e1c44](https://github.com/InnerOpen/marvin-sdk/commit/30e1c44cc46dab78fd0eabdff58a9ae671ca39d0))


### Reverts

* **types:** drop the AI provider logo types until core has the route ([3f120f4](https://github.com/InnerOpen/marvin-sdk/commit/3f120f497aed0d76a0b752a521f4c89bb495e3c2))

## [5.28.1](https://github.com/InnerOpen/marvin-sdk/compare/v5.28.0...v5.28.1) (2026-10-16)


### Bug Fixes

* **types:** character pack persona types as CI generates them (pydantic 2.14: one CharacterPackPersona, not -Input/-Output) ([7814e16](https://github.com/InnerOpen/marvin-sdk/commit/7814e16bfd36db229074d2bfea7239f19644b49e))

# [5.28.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.27.0...v5.28.0) (2026-10-16)


### Features

* **types:** character pack persona — pack sheet, pick/reset, pack download, agent persona and mood ([f5351f3](https://github.com/InnerOpen/marvin-sdk/commit/f5351f3b9765441e5b8882ad8a9b2a11ae185828))

# [5.27.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.26.0...v5.27.0) (2026-10-16)


### Features

* **types:** AI provider logos (hasLogo, GET /api/ai/provider-types/{slug}/logo) ([021b346](https://github.com/InnerOpen/marvin-sdk/commit/021b3468700a6ecac620edc03ef3a17e327f9405))

# [5.26.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.25.0...v5.26.0) (2026-10-16)


### Features

* **types:** a collection's integration provider, icon and logo flag (the sidebar shows the provider's mark) ([893dc55](https://github.com/InnerOpen/marvin-sdk/commit/893dc55d893a66371aaa5f4bccca9e4b253035cb))

# [5.25.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.24.0...v5.25.0) (2026-10-16)


### Features

* **types:** a collection's sourceIntegrationName (the sidebar groups integration collections under it) ([3fd076d](https://github.com/InnerOpen/marvin-sdk/commit/3fd076da534b93b7db8c9809cdd613620f6f3526))

# [5.24.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.23.0...v5.24.0) (2026-10-16)


### Features

* **types:** structured entry search (POST /api/platform/entries/query) ([639c5ae](https://github.com/InnerOpen/marvin-sdk/commit/639c5aee06549cdbf70c058f796a5890253c0dcc))

# [5.23.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.22.0...v5.23.0) (2026-10-15)


### Features

* **types:** connected MCP apps (self and admin) ([f340eb0](https://github.com/InnerOpen/marvin-sdk/commit/f340eb05e3d7581d7c4f77372c014d506f42297b))

# [5.22.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.21.0...v5.22.0) (2026-10-15)


### Features

* **types:** workspace storage — backup buckets, own backups (list, back up now, download) ([1834b9c](https://github.com/InnerOpen/marvin-sdk/commit/1834b9c6e17459c6336249cb448efe0a1f708e84))

# [5.21.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.20.0...v5.21.0) (2026-10-15)


### Features

* **types:** the admin remote MCP policy (RemoteMcpRead, RemoteMcpUpdate) ([93b8534](https://github.com/InnerOpen/marvin-sdk/commit/93b85340460b4bd1b31cd3bbf13686e38e6017c9))

# [5.20.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.19.0...v5.20.0) (2026-10-15)


### Features

* **types:** workspace storage bundle switch and admin workspace-buckets list ([9e5db87](https://github.com/InnerOpen/marvin-sdk/commit/9e5db87361a6b045adfbd68f3ea4e1d992d49ed4))

# [5.19.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.18.0...v5.19.0) (2026-10-15)


### Features

* **types:** workspace storage copy plan and copy start ([daa4fb8](https://github.com/InnerOpen/marvin-sdk/commit/daa4fb86de41b910475560ec9e46496fe13bfc02))

# [5.18.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.17.0...v5.18.0) (2026-10-14)


### Features

* **types:** workspace storage settings (WorkspaceStorage*) and the admin workspace-storage policy ([eed4b81](https://github.com/InnerOpen/marvin-sdk/commit/eed4b818068f862ee7b3b6d19a84b6f2e393558f))

# [5.17.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.16.0...v5.17.0) (2026-10-14)


### Features

* **types:** collections carry inSidebar ([9ac089b](https://github.com/InnerOpen/marvin-sdk/commit/9ac089bf95c01d6c5ef2327e6a98d8714ca92212))

# [5.16.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.15.0...v5.16.0) (2026-10-14)


### Features

* **types:** admin overview carries signIns and pluginUpdates ([c78a9ec](https://github.com/InnerOpen/marvin-sdk/commit/c78a9ec0ebd8bf7cac4e9c24a60dc38ac7822f6c))

# [5.15.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.14.0...v5.15.0) (2026-10-14)


### Features

* **types:** AI settings carry agentStepsDefault / agentStepsCap ([b4a8f89](https://github.com/InnerOpen/marvin-sdk/commit/b4a8f89ca4ebcf30768e4a2afb1fe316153b2e40))

# [5.14.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.13.0...v5.14.0) (2026-10-14)


### Features

* **types:** admin overview, security policy and email branding; workflow and agent limits ([dccdcba](https://github.com/InnerOpen/marvin-sdk/commit/dccdcbabd255dd157cae5cda46afdd60c7e7c261))

# [5.13.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.12.0...v5.13.0) (2026-10-14)


### Features

* **types:** Ask thread search (q, match) and the admin database report ([1c415a9](https://github.com/InnerOpen/marvin-sdk/commit/1c415a9cbb5467f512a3a577adea5824cf1c0e6d))

# [5.12.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.11.1...v5.12.0) (2026-10-14)


### Features

* **types:** AI executions carry cachedPromptTokens / cacheWriteTokens ([c302f2e](https://github.com/InnerOpen/marvin-sdk/commit/c302f2e31386a3f3d7a6fd1df3734a46c9d0347e))

## [5.11.1](https://github.com/InnerOpen/marvin-sdk/compare/v5.11.0...v5.11.1) (2026-10-14)


### Bug Fixes

* **http:** a 5xx error carries the server's detail, not just "Server error: 502" ([4d2ee30](https://github.com/InnerOpen/marvin-sdk/commit/4d2ee3013a18506f8fce9f274754a79aeab795ff))

# [5.11.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.10.0...v5.11.0) (2026-10-14)


### Features

* **types:** assets list takes `decision` (what an approval that showed the picture said) ([dc600d5](https://github.com/InnerOpen/marvin-sdk/commit/dc600d5fd2be3b6cfc9714d711f35e4e9f578394))

# [5.10.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.9.0...v5.10.0) (2026-10-14)


### Features

* **types:** an approval's picture (imageUrl on approvals and dashboard briefs) ([a3036b7](https://github.com/InnerOpen/marvin-sdk/commit/a3036b7841af8ce975cf20b8b934ac00f34dd241))

# [5.9.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.8.0...v5.9.0) (2026-10-14)


### Features

* **types:** site.privacy — controller, processors, cookies, consent, banner_required ([6df9a51](https://github.com/InnerOpen/marvin-sdk/commit/6df9a51a6a8c4464a0aa64de3e23efee709309f7))

# [5.8.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.7.0...v5.8.0) (2026-10-14)


### Features

* **types:** dashboard — publishing by week, recent-for-you, content by type ([9f7f98b](https://github.com/InnerOpen/marvin-sdk/commit/9f7f98b7c0d695c4df3249c90d6449396cc4f51c))

# [5.7.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.6.3...v5.7.0) (2026-10-13)


### Features

* **types:** dashboard panels — approvals, parked runs, upcoming, health strip, runs by day ([2c11424](https://github.com/InnerOpen/marvin-sdk/commit/2c11424e042b8409f980ce177d4fe3ff946f03d2))

## [5.6.3](https://github.com/InnerOpen/marvin-sdk/compare/v5.6.2...v5.6.3) (2026-10-13)


### Bug Fixes

* **types:** asset and resource type counts (GET /assets/types, /resources/types) ([c5e35f7](https://github.com/InnerOpen/marvin-sdk/commit/c5e35f7ef524dfb0dabf85bd5949254cf861d534))

## [5.6.2](https://github.com/InnerOpen/marvin-sdk/compare/v5.6.1...v5.6.2) (2026-10-13)


### Bug Fixes

* **types:** approval choices (choices/choice on approvals, choice on decide) and the cancel-execution route ([89bc901](https://github.com/InnerOpen/marvin-sdk/commit/89bc9016e6ee878a572ba012f9855396f3af3ac5))

## [5.6.1](https://github.com/InnerOpen/marvin-sdk/compare/v5.6.0...v5.6.1) (2026-10-13)


### Bug Fixes

* **types:** WorkflowLibraryEntryType.dateFields — an entry type's date fields for recipe date pickers ([d810031](https://github.com/InnerOpen/marvin-sdk/commit/d810031c5b4be0839b9a50382f12b053fccafc30))

# [5.6.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.5.0...v5.6.0) (2026-10-12)


### Features

* **automations:** run(id, inputs) — a manual workflow's run inputs ([e3b499f](https://github.com/InnerOpen/marvin-sdk/commit/e3b499fbaf5ace81ace7fc104e418122e7242b57))

# [5.5.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.4.0...v5.5.0) (2026-10-12)


### Features

* **assets:** list filters — origin, versions, source, tags, collection, sort; versionsCount ([f5f3c21](https://github.com/InnerOpen/marvin-sdk/commit/f5f3c218a267d3d2b7c4db9ad00b50bb3eca3e36))

# [5.4.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.3.0...v5.4.0) (2026-10-12)


### Features

* **types:** POST /api/automations/{id}/run?background=true — start a run without waiting for it ([b347366](https://github.com/InnerOpen/marvin-sdk/commit/b34736621cdd76428f385525f623280191c4e6b0))

# [5.3.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.2.0...v5.3.0) (2026-10-12)


### Features

* **types:** one-tap Approve/Deny on a waiting workflow's push — POST /api/self/push/workflow-approvals/{id}/{decision} ([71c5719](https://github.com/InnerOpen/marvin-sdk/commit/71c5719ab016d124856e3e87bdd3562db2bac787))

# [5.2.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.1.0...v5.2.0) (2026-10-12)


### Features

* **types:** workflow approvals — GET /api/automations/approvals, POST …/{id}/decide ([3971bda](https://github.com/InnerOpen/marvin-sdk/commit/3971bda9fcc44c92478a4b147dcfc20a219656e5))

# [5.1.0](https://github.com/InnerOpen/marvin-sdk/compare/v5.0.0...v5.1.0) (2026-10-11)


### Features

* **types:** WorkflowRecipe.source — recipes shipped by an installed integration ([153c31a](https://github.com/InnerOpen/marvin-sdk/commit/153c31a0570d4e1aebd468a627faefa914b1dc23))

# [5.0.0](https://github.com/InnerOpen/marvin-sdk/compare/v4.5.0...v5.0.0) (2026-10-10)


### Features

* **admin:** remove the maintenance cleanup methods ([868687c](https://github.com/InnerOpen/marvin-sdk/commit/868687c13aef50649b1a61a7f429cb2a11cb639d))


### BREAKING CHANGES

* **admin:** adminMaintenance.cleanTemp(), cleanupEvents(), cleanupTokens(), clearCache() and
optimizeDatabase() are removed; run the matching system scheduled task instead.

# [4.5.0](https://github.com/InnerOpen/marvin-sdk/compare/v4.4.0...v4.5.0) (2026-10-10)


### Features

* **automations:** workflow provenance and capability steps ([8a484af](https://github.com/InnerOpen/marvin-sdk/commit/8a484afd9c2871ffbf89ce8ee1b28a14ffb8cef1))

# [4.4.0](https://github.com/InnerOpen/marvin-sdk/compare/v4.3.0...v4.4.0) (2026-10-06)


### Features

* **platform:** events.getConnectionsSummary and events.getConnections ([eadbaf7](https://github.com/InnerOpen/marvin-sdk/commit/eadbaf7dbb6fb3fe2fd2981755524dd0b6577b2e))

# [4.3.0](https://github.com/InnerOpen/marvin-sdk/compare/v4.2.0...v4.3.0) (2026-10-06)


### Bug Fixes

* **platform:** assets.getFile returned undefined for every file; add assets.download ([2e115d0](https://github.com/InnerOpen/marvin-sdk/commit/2e115d0cdfe3611d20c6d252d573260065710b24))


### Features

* **platform:** review queue, dashboard, blueprints, signature schemes, collection preview/members ([5244b48](https://github.com/InnerOpen/marvin-sdk/commit/5244b481d9fc223f937eedb97a31e7047f4d21cb))
* **publish:** tag, slug and updatedSince entry filters, and assets.download ([3b5afaf](https://github.com/InnerOpen/marvin-sdk/commit/3b5afaf54f564fdd1e570f28a7f4d4c88c875721))

# [4.2.0](https://github.com/InnerOpen/marvin-sdk/compare/v4.1.0...v4.2.0) (2026-10-05)


### Features

* expand: 'full' on collections.entries and entries.list ([3bace3d](https://github.com/InnerOpen/marvin-sdk/commit/3bace3d854325615fd42ad3d207760b435ccce1e))

# [4.1.0](https://github.com/InnerOpen/marvin-sdk/compare/v4.0.0...v4.1.0) (2026-10-05)


### Bug Fixes

* **http:** empty JSON bodies and retries after a response ([9eb28f5](https://github.com/InnerOpen/marvin-sdk/commit/9eb28f59e1bd151541ff7bb4f21fc1327aa083bf))
* **http:** retry safe reads on 429/502/503/504, honouring Retry-After ([7efdd98](https://github.com/InnerOpen/marvin-sdk/commit/7efdd98682b6eea80129e92c73d1b4647b92857f))


### Features

* **platform:** integration error handling, workflow samples and site rebuild ([b39b2fa](https://github.com/InnerOpen/marvin-sdk/commit/b39b2faaee476c013cb5193043d740a83fd82860))

# [4.0.0](https://github.com/inneropen/marvin-sdk/compare/v3.3.0...v4.0.0) (2026-10-04)


### Features

* **automations:** dryRun() takes an entryId/eventId sample ([b7a4819](https://github.com/inneropen/marvin-sdk/commit/b7a481913e3fda0d8eaf71b9df52a45044ec112a))
* **platform:** remove the notifications module and events.getOptionsLegacy() ([a321a6a](https://github.com/inneropen/marvin-sdk/commit/a321a6a7cf47fccd3a2637fe4b33c3b23b650acf))


### BREAKING CHANGES

* **automations:** AutomationDryRunResult.dryRun is now dry_run, and
AutomationPlanStep.targetIndex / actionIndex are now target_index / action_index,
matching the response body (the camelCase names were never populated).
* **platform:** platform.notifications, NotificationsModule, the Notification,
NotificationCreate, NotificationUpdate and NotificationExecutionLog types, and
events.getOptionsLegacy() are removed. Use the Apprise integration for
notifications and events.getOptions() for event types.

# [3.3.0](https://github.com/inneropen/marvin-sdk/compare/v3.2.0...v3.3.0) (2026-07-26)


### Features

* **ai/settings:** sources() — invocation-source catalog for the policy editor ([3b25155](https://github.com/inneropen/marvin-sdk/commit/3b25155b7f162de2211b35a276a078d50feed216))
* **ai:** add AIModule.agent() for the tool-calling agent loop ([e5b774c](https://github.com/inneropen/marvin-sdk/commit/e5b774cbfb1b6ae75e94d595519ddb3ab006dffd))
* **ai:** add defaultRegister to AISettings ([e91926b](https://github.com/inneropen/marvin-sdk/commit/e91926b35d05cd2255dcb0a9b3819477eb5704af))
* **ai:** model management module (installed models + Ollama pull) ([5cc4981](https://github.com/inneropen/marvin-sdk/commit/5cc4981515a1465fc547b4766548c8a1cb6725ae))
* **ai:** per-request timeout + agent tone register ([cb3fbe7](https://github.com/inneropen/marvin-sdk/commit/cb3fbe75cab390d957921a38c4457bb859150d77))
* **ai:** reflect compose/revise result fields (warnings, outcome, proposed) ([8ca7da4](https://github.com/inneropen/marvin-sdk/commit/8ca7da4c93f17d156390c9e0737bc0bb27a7f6c3))
* **ai:** reviseEntry SDK method — the compose counterpart ([e00052b](https://github.com/inneropen/marvin-sdk/commit/e00052b3699cf733b27a8b3961b08acec6c90f40))
* **automation:** condition groups + new operators + step ids (types) ([22874ad](https://github.com/inneropen/marvin-sdk/commit/22874ad553fb83c83e27ced5514ccfa3e917378a))
* **automation:** execution history — runs + per-step records ([8bc932a](https://github.com/inneropen/marvin-sdk/commit/8bc932a59991bd89a870223eb6fd0bf73cbbc924))
* **automation:** incoming webhooks SDK module + trigger types ([85e139b](https://github.com/inneropen/marvin-sdk/commit/85e139b2baed0203ad76cd16d1254a310f4502f1))
* **automations:** add dryRun() + dry-run plan types ([990ff7b](https://github.com/inneropen/marvin-sdk/commit/990ff7b3fb57a9ba1cd50fc868bb9788f9c39ac6))
* **automations:** collection_slug/collection_id on entry actions ([c404b62](https://github.com/inneropen/marvin-sdk/commit/c404b622e456ec305b7d15602578fd9b7dd6b0a5))
* **automations:** mirror the server definition schema ([a4b74d8](https://github.com/inneropen/marvin-sdk/commit/a4b74d852245f049e1f39aef7922427ef52cc5ef))
* **automation:** target an entry by slug in operation actions ([1aa26a0](https://github.com/inneropen/marvin-sdk/commit/1aa26a0fd7b9c75c26b09a6463444053c6a4a703))
* **automation:** target selector (FROM) + dry-run preview ([4715a42](https://github.com/inneropen/marvin-sdk/commit/4715a426282f9b51c82370e425ec1e845b584b9f))
* **automation:** trigger_groups on options (grouped event picker) ([9f1576b](https://github.com/inneropen/marvin-sdk/commit/9f1576bdfdf035429ef0262206a7a3ebc5b67a07))
* **automation:** validate() + per-trigger condition fields ([d39396c](https://github.com/inneropen/marvin-sdk/commit/d39396cb2443684d0ad4edb1d708699fce01efb1))
* **entries:** expose entry description ([bb37c92](https://github.com/inneropen/marvin-sdk/commit/bb37c92e7cfb80fb7602647aabfb29e03c42e3f3))
* **eventLog:** correlation_id chain filter ([1b12828](https://github.com/inneropen/marvin-sdk/commit/1b12828ee35834f44f5f60831aafa5d00ec6d88a))
* **integrations:** IntegrationsModule on the platform client ([c899b17](https://github.com/inneropen/marvin-sdk/commit/c899b178fd3a4cb003a4112d8f65fa7895791981))
* **integrations:** listPlugins() for installed-plugin introspection ([363e32d](https://github.com/inneropen/marvin-sdk/commit/363e32dd8769448e2a92babd0a05bd04d8274825))
* **integrations:** subscription methods for integration⇄event connections ([b0c2868](https://github.com/inneropen/marvin-sdk/commit/b0c2868232a2802bbaf3c5b19afe4f97448a48ae))
* **platform:** add TagsModule + Tag types; regen schema with tags ([317b532](https://github.com/inneropen/marvin-sdk/commit/317b53242f00d34c789da92096d60b9b407e64af))
* **platform:** AI automations, tools, MCP servers, chat + persona settings ([fd22aae](https://github.com/inneropen/marvin-sdk/commit/fd22aae83398bab427da6ff7efbbf61b4b112b4d))
* **platform:** tags on assets/resources — attach/detach + regen schema ([be74915](https://github.com/inneropen/marvin-sdk/commit/be74915ea3f359f04cb45216f5e0b841f1160582))
* **types:** typed SiteSeo on published site configuration ([0ceaec2](https://github.com/inneropen/marvin-sdk/commit/0ceaec2897fa83f0c97b19a250b35aa7ce5a9a67))

# [3.2.0-next.28](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.27...v3.2.0-next.28) (2026-07-25)


### Features

* **ai/settings:** sources() — invocation-source catalog for the policy editor ([3b25155](https://github.com/inneropen/marvin-sdk/commit/3b25155b7f162de2211b35a276a078d50feed216))
* **ai:** add defaultRegister to AISettings ([e91926b](https://github.com/inneropen/marvin-sdk/commit/e91926b35d05cd2255dcb0a9b3819477eb5704af))
* **ai:** reflect compose/revise result fields (warnings, outcome, proposed) ([8ca7da4](https://github.com/inneropen/marvin-sdk/commit/8ca7da4c93f17d156390c9e0737bc0bb27a7f6c3))
* **ai:** reviseEntry SDK method — the compose counterpart ([e00052b](https://github.com/inneropen/marvin-sdk/commit/e00052b3699cf733b27a8b3961b08acec6c90f40))
* **automation:** condition groups + new operators + step ids (types) ([22874ad](https://github.com/inneropen/marvin-sdk/commit/22874ad553fb83c83e27ced5514ccfa3e917378a))
* **automations:** add dryRun() + dry-run plan types ([990ff7b](https://github.com/inneropen/marvin-sdk/commit/990ff7b3fb57a9ba1cd50fc868bb9788f9c39ac6))
* **automations:** collection_slug/collection_id on entry actions ([c404b62](https://github.com/inneropen/marvin-sdk/commit/c404b622e456ec305b7d15602578fd9b7dd6b0a5))
* **automations:** mirror the server definition schema ([a4b74d8](https://github.com/inneropen/marvin-sdk/commit/a4b74d852245f049e1f39aef7922427ef52cc5ef))
* **automation:** trigger_groups on options (grouped event picker) ([9f1576b](https://github.com/inneropen/marvin-sdk/commit/9f1576bdfdf035429ef0262206a7a3ebc5b67a07))
* **entries:** expose entry description ([bb37c92](https://github.com/inneropen/marvin-sdk/commit/bb37c92e7cfb80fb7602647aabfb29e03c42e3f3))
* **eventLog:** correlation_id chain filter ([1b12828](https://github.com/inneropen/marvin-sdk/commit/1b12828ee35834f44f5f60831aafa5d00ec6d88a))
* **integrations:** IntegrationsModule on the platform client ([c899b17](https://github.com/inneropen/marvin-sdk/commit/c899b178fd3a4cb003a4112d8f65fa7895791981))
* **integrations:** listPlugins() for installed-plugin introspection ([363e32d](https://github.com/inneropen/marvin-sdk/commit/363e32dd8769448e2a92babd0a05bd04d8274825))
* **integrations:** subscription methods for integration⇄event connections ([b0c2868](https://github.com/inneropen/marvin-sdk/commit/b0c2868232a2802bbaf3c5b19afe4f97448a48ae))
* **platform:** add TagsModule + Tag types; regen schema with tags ([317b532](https://github.com/inneropen/marvin-sdk/commit/317b53242f00d34c789da92096d60b9b407e64af))
* **platform:** tags on assets/resources — attach/detach + regen schema ([be74915](https://github.com/inneropen/marvin-sdk/commit/be74915ea3f359f04cb45216f5e0b841f1160582))
* **types:** typed SiteSeo on published site configuration ([0ceaec2](https://github.com/inneropen/marvin-sdk/commit/0ceaec2897fa83f0c97b19a250b35aa7ce5a9a67))

# [3.2.0-next.27](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.26...v3.2.0-next.27) (2026-07-20)


### Features

* **ai:** per-request timeout + agent tone register ([cb3fbe7](https://github.com/inneropen/marvin-sdk/commit/cb3fbe75cab390d957921a38c4457bb859150d77))

# [3.2.0-next.26](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.25...v3.2.0-next.26) (2026-07-20)


### Features

* **ai:** add AIModule.agent() for the tool-calling agent loop ([e5b774c](https://github.com/inneropen/marvin-sdk/commit/e5b774cbfb1b6ae75e94d595519ddb3ab006dffd))
* **ai:** model management module (installed models + Ollama pull) ([5cc4981](https://github.com/inneropen/marvin-sdk/commit/5cc4981515a1465fc547b4766548c8a1cb6725ae))
* **automation:** execution history — runs + per-step records ([8bc932a](https://github.com/inneropen/marvin-sdk/commit/8bc932a59991bd89a870223eb6fd0bf73cbbc924))
* **automation:** incoming webhooks SDK module + trigger types ([85e139b](https://github.com/inneropen/marvin-sdk/commit/85e139b2baed0203ad76cd16d1254a310f4502f1))
* **automation:** target an entry by slug in operation actions ([1aa26a0](https://github.com/inneropen/marvin-sdk/commit/1aa26a0fd7b9c75c26b09a6463444053c6a4a703))
* **automation:** target selector (FROM) + dry-run preview ([4715a42](https://github.com/inneropen/marvin-sdk/commit/4715a426282f9b51c82370e425ec1e845b584b9f))
* **automation:** validate() + per-trigger condition fields ([d39396c](https://github.com/inneropen/marvin-sdk/commit/d39396cb2443684d0ad4edb1d708699fce01efb1))

# [3.2.0-next.25](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.24...v3.2.0-next.25) (2026-07-20)


### Features

* **platform:** AI automations, tools, MCP servers, chat + persona settings ([fd22aae](https://github.com/inneropen/marvin-sdk/commit/fd22aae83398bab427da6ff7efbbf61b4b112b4d))

# [3.2.0-next.24](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.23...v3.2.0-next.24) (2026-07-18)


### Features

* **ai:** add `source` to execute + compose request types ([f974acb](https://github.com/inneropen/marvin-sdk/commit/f974acbcb721e4c1ee7cf608a002b42a230a7ced))

# [3.2.0-next.23](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.22...v3.2.0-next.23) (2026-07-18)


### Bug Fixes

* **release:** parse gitmoji-prefixed commit subjects ([a464cff](https://github.com/inneropen/marvin-sdk/commit/a464cff5934196cc2f5019ef4547a29b68c042c2))


### Features

* **ai:** add operations.composeEntry() for the compose-entry endpoint ([485fc93](https://github.com/inneropen/marvin-sdk/commit/485fc935421a91006b8ed3dc83fe87b0cc21ec58))
* **collections:** SDK reorder() + isSystem/isPublic types ([bb39b7b](https://github.com/inneropen/marvin-sdk/commit/bb39b7b5849a10ffa7edf5e987d7d7e1b1562498))
* **collections:** SDK understands smart collections ([d141bbe](https://github.com/inneropen/marvin-sdk/commit/d141bbe5d0f7e95f7ce90aaa034cc56eb0b928b8))
* **platform:** add methods for full API coverage ([87b23db](https://github.com/inneropen/marvin-sdk/commit/87b23db13e2b14a1b6de1c83aa400e7d4357df2e))

# [3.2.0-next.22](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.21...v3.2.0-next.22) (2026-07-17)


### Features

* add platform.ai module (providers, models, operations, executions, settings) ([7ac984a](https://github.com/inneropen/marvin-sdk/commit/7ac984a808e76003ea1abf1a09c138ca97fdf66e))

# [3.2.0-next.21](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.20...v3.2.0-next.21) (2026-07-17)


### Bug Fixes

* notifications.list() unwraps pagination response items ([7e275e5](https://github.com/inneropen/marvin-sdk/commit/7e275e565efbb1444e09aaff56b1b8a3d20ee25f))

# [3.2.0-next.20](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.19...v3.2.0-next.20) (2026-07-16)


### Features

* add get(id) to SecretsModule and VariablesModule ([60aacc8](https://github.com/inneropen/marvin-sdk/commit/60aacc82b1f26d24846435ea4d0eb6b710ea1ac0))

# [3.2.0-next.19](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.18...v3.2.0-next.19) (2026-07-16)


### Features

* fill SDK gaps — 42 missing endpoints now covered ([45bead9](https://github.com/inneropen/marvin-sdk/commit/45bead9ca770afd627ac6fb4ddf9c130fb5307f4))

# [3.2.0-next.18](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.17...v3.2.0-next.18) (2026-07-16)


### Features

* regenerate schema from live API; add EmailEventSubscriptions module ([eba829e](https://github.com/inneropen/marvin-sdk/commit/eba829efb3fb79a69ada3281b782000441b26593))

# [3.2.0-next.17](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.16...v3.2.0-next.17) (2026-07-16)


### Features

* add WorkspacesModule.importBundle() method ([636d6d1](https://github.com/inneropen/marvin-sdk/commit/636d6d17608436cbb1d155d8058ed667ed6f7ec1))

# [3.2.0-next.16](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.15...v3.2.0-next.16) (2026-07-15)


### Bug Fixes

* Update getOptions() to call /api/event/types endpoint ([4fd1a02](https://github.com/inneropen/marvin-sdk/commit/4fd1a02617f7f46ef9da40d2b29ae3c9b0fa945b))

# [3.2.0-next.15](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.14...v3.2.0-next.15) (2026-07-15)


### Features

* Add VariablesModule to SDK ([a5d5d6c](https://github.com/inneropen/marvin-sdk/commit/a5d5d6cc2525fe787365f19e753d271665b74de4))

# [3.2.0-next.14](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.13...v3.2.0-next.14) (2026-07-15)


### Features

* Add SecretsModule to SDK (list, slugs, create, update, delete) ([302e93c](https://github.com/inneropen/marvin-sdk/commit/302e93c10651abf01e77571a867c7011288d1598))

# [3.2.0-next.13](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.12...v3.2.0-next.13) (2026-07-15)


### Features

* Add log(), logs(), test() methods to WebhooksModule ([54e6e71](https://github.com/inneropen/marvin-sdk/commit/54e6e713cfda0395b40149e0afabc9e92b79a652))

# [3.2.0-next.12](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.11...v3.2.0-next.12) (2026-07-15)


### Bug Fixes

* Remove client-side URL SSRF validation — server enforces security ([3039717](https://github.com/inneropen/marvin-sdk/commit/3039717128830056a3a62b9254862942fc800ee4))

# [3.2.0-next.11](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.10...v3.2.0-next.11) (2026-07-15)


### Features

* Add scheduledTasks.log() method for workspace execution log ([acf88e0](https://github.com/inneropen/marvin-sdk/commit/acf88e07868afb6c7d490e1e52af14d1a76287d8))

# [3.2.0-next.10](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.9...v3.2.0-next.10) (2026-07-14)


### Bug Fixes

* Include queried collection in collectionSlugs for complete membership list ([4080d12](https://github.com/inneropen/marvin-sdk/commit/4080d12bcae1adea8625916c5d98c6fe65a4ae5e))


### Features

* CollectionEntry and EntryAsset/Resource with consistent entryMetadata ([2d852bc](https://github.com/inneropen/marvin-sdk/commit/2d852bcec140e1168927bf802add0dba0eeaae75))
* Entry.collections uses EntryCollectionContext with entryMetadata ([a91fb3d](https://github.com/inneropen/marvin-sdk/commit/a91fb3d5cab76f5bdf6f49cf30ed01753b563166))
* ListEntry type — entries.list() collections use entryMetadata convention ([d333cc7](https://github.com/inneropen/marvin-sdk/commit/d333cc7e596c946e64fa3237c03f6ec12da5776e))

# [3.2.0-next.9](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.8...v3.2.0-next.9) (2026-07-14)


### Bug Fixes

* Update debug prefix from [Marvin] to [Marvin SDK] ([8a48a5e](https://github.com/inneropen/marvin-sdk/commit/8a48a5ebc5b71a301de3d9599c9157861528121f))

# [3.2.0-next.8](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.7...v3.2.0-next.8) (2026-07-14)


### Bug Fixes

* Filter renderers.list() to only return entry types where isRendered is true ([2387479](https://github.com/inneropen/marvin-sdk/commit/2387479d9cb903c84bea58e90902ee38471dad4c))

# [3.2.0-next.7](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.6...v3.2.0-next.7) (2026-07-14)


### Bug Fixes

* Update debug prefix from [Marvin] to [Marvin SDK] ([51f06c4](https://github.com/inneropen/marvin-sdk/commit/51f06c4267aa4e24b6030f0d7b00d570b74d23c9))

# [3.2.0-next.6](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.5...v3.2.0-next.6) (2026-07-14)


### Bug Fixes

* Regenerate schema and fix missing/duplicate types ([e1876eb](https://github.com/inneropen/marvin-sdk/commit/e1876eb7151e6a5fce7edd6ad6cdc267e3da2eb2))
* Update generated schema for metadata_json rename and EntryCollectionRead ([0b688a5](https://github.com/inneropen/marvin-sdk/commit/0b688a53cc7eaccd92b735aa5b68f3445733a8a6))


### Features

* Add updateEntryJunction method to CollectionsModule ([3caa092](https://github.com/inneropen/marvin-sdk/commit/3caa09225c9dcdeb5aa6e004df4febe3181f7bb0))

# [3.2.0-next.5](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.4...v3.2.0-next.5) (2026-07-14)


### Features

* Rich collection attachments + drop unused junction fields ([5cab475](https://github.com/inneropen/marvin-sdk/commit/5cab4753378a9d211209b18a2b489fab8fde292a))

# [3.2.0-next.4](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.3...v3.2.0-next.4) (2026-07-14)


### Features

* Add updateEntryJunction method to CollectionsModule ([26e41f8](https://github.com/inneropen/marvin-sdk/commit/26e41f8573c5363fb3bb442304ef6219f936dbae))

# [3.2.0-next.3](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.2...v3.2.0-next.3) (2026-07-14)


### Bug Fixes

* Update generated schema for metadata_json rename and EntryCollectionRead ([520e142](https://github.com/inneropen/marvin-sdk/commit/520e1429a72b6a2b1ff10607f0f68ba3c7aeaeec))

# [3.2.0-next.2](https://github.com/inneropen/marvin-sdk/compare/v3.2.0-next.1...v3.2.0-next.2) (2026-07-14)


### Bug Fixes

* Remove duplicate schema types after merge conflict resolution ([d6e9071](https://github.com/inneropen/marvin-sdk/commit/d6e9071d86575cc0d290d455a87b3c55e0891d13))


### Features

* Rich collection attachments + drop unused junction fields ([e96013c](https://github.com/inneropen/marvin-sdk/commit/e96013c1be957ca962631c299cd0d87461af5b96))

# [3.2.0-next.1](https://github.com/inneropen/marvin-sdk/compare/v3.1.0...v3.2.0-next.1) (2026-07-14)


### Features

* Rich relationship editing for entry assets & resources ([ba4b7a6](https://github.com/inneropen/marvin-sdk/commit/ba4b7a693b54ff168acec2b5683e46465a1a47e1))

# [3.1.0](https://github.com/inneropen/marvin-sdk/compare/v3.0.1...v3.1.0) (2026-07-13)


### Features

* Add rich relationship types and Entry helpers ([36bfad5](https://github.com/inneropen/marvin-sdk/commit/36bfad56cd67f0579cdc169f78b768dcb71299cb))

## [3.0.1](https://github.com/inneropen/marvin-sdk/compare/v3.0.0...v3.0.1) (2026-07-13)


### Bug Fixes

* Align hand-written types with generated OpenAPI schema ([0445144](https://github.com/inneropen/marvin-sdk/commit/04451447b64d20d4e31908e43247bfb693cccf67))
* Replace all hand-written publishing types with generated schema aliases ([8487e2a](https://github.com/inneropen/marvin-sdk/commit/8487e2a6f1c65e02ef8896c0130b3b4b73a56cdc))
* Rewrite all drifted types to match generated OpenAPI schema ([8d73839](https://github.com/inneropen/marvin-sdk/commit/8d73839d33ef9b4a4212d24af21a2ea35c633472))

# [3.0.0](https://github.com/inneropen/marvin-sdk/compare/v2.0.1...v3.0.0) (2026-07-13)


### Bug Fixes

* Address all HIGH priority security vulnerabilities ([a06d34b](https://github.com/inneropen/marvin-sdk/commit/a06d34bd1c422befef705f2ddb7d8888e81f68d7))
* Address all MEDIUM priority security and quality issues ([655cf80](https://github.com/inneropen/marvin-sdk/commit/655cf8020db3abc492b426bcc21c3a2309e5e090))
* Align hand-written types with generated OpenAPI schema ([0445144](https://github.com/inneropen/marvin-sdk/commit/04451447b64d20d4e31908e43247bfb693cccf67))
* Disable typedoc plugin in mkdocs.yml ([bb2971f](https://github.com/inneropen/marvin-sdk/commit/bb2971f6cdc1266b62640ee5387a1846dba9cbd4))
* **docs:** Fix MkDocs build errors in strict mode ([dd32cf6](https://github.com/inneropen/marvin-sdk/commit/dd32cf6229c981cb30b11508b9bff75530cac939)), closes [#assets--images](https://github.com/inneropen/marvin-sdk/issues/assets--images) [#assets-images](https://github.com/inneropen/marvin-sdk/issues/assets-images) [#metadata--seo](https://github.com/inneropen/marvin-sdk/issues/metadata--seo) [#metadata-seo](https://github.com/inneropen/marvin-sdk/issues/metadata-seo)
* Guard all process.env access for browser compatibility ([c0b3d47](https://github.com/inneropen/marvin-sdk/commit/c0b3d47bf103e95e1ec1aee25cc1e4c0517bb113))
* Guard process.env access in config and platform client for browser compatibility ([9a64c47](https://github.com/inneropen/marvin-sdk/commit/9a64c4706b4520c4caf312381570c74914f2d938))
* Replace all hand-written publishing types with generated schema aliases ([8487e2a](https://github.com/inneropen/marvin-sdk/commit/8487e2a6f1c65e02ef8896c0130b3b4b73a56cdc))
* Rewrite all drifted types to match generated OpenAPI schema ([8d73839](https://github.com/inneropen/marvin-sdk/commit/8d73839d33ef9b4a4212d24af21a2ea35c633472))
* Use PUBLISHING_TOKEN parameter name ([f0a505e](https://github.com/inneropen/marvin-sdk/commit/f0a505eaa80cfeaec440a187c99b505a794ea4f4))


### Features

* Add dedicated /publish entry point and MARVIN_USER_TOKEN support ([97cfbdb](https://github.com/inneropen/marvin-sdk/commit/97cfbdb84f417fe0b2ca430b14548963b18970d3))
* Add entryTypes module to publishing client ([468fab1](https://github.com/inneropen/marvin-sdk/commit/468fab1102632cfb1670176fe8eeb0f2eaf8a6fd))
* Add SDK security reviewer agent ([0406d78](https://github.com/inneropen/marvin-sdk/commit/0406d78fdc3d1f2323eea2bfc208bbb6fd66277d))
* Add workspace export method ([dc36087](https://github.com/inneropen/marvin-sdk/commit/dc36087a5e559627c37ce6a6917c8499c5807dfd))
* Improve debug logging - show response data preview and mask tokens ([70c65bb](https://github.com/inneropen/marvin-sdk/commit/70c65bbea7b7ccf9542277e23611b390b8a441ae))
* Improve error handling, add typed errors, and collection fallback helper ([8b6c41e](https://github.com/inneropen/marvin-sdk/commit/8b6c41ed451e84a159bb71b96edb45343d8fd7f1))
* Print full JSON response in debug mode instead of preview ([943bfa9](https://github.com/inneropen/marvin-sdk/commit/943bfa9c00f71fe1baa48ee70b30b291be23d290))
* Rename entryTypes → renderers in publishing client, add isRendered flag ([b0f5ca2](https://github.com/inneropen/marvin-sdk/commit/b0f5ca2ba6a2c19d9a5bd24142c63f2c304bd67d))


### BREAKING CHANGES

* /publish export now points to dedicated publishing API

Changes:
- Created src/publish.ts as dedicated read-only Publishing API entry point
- Updated /publish export in package.json to use new entry point
- Added MARVIN_USER_TOKEN environment variable support for Platform API
- Made Platform API config optional with environment defaults
- Created comprehensive AUTHENTICATION.md guide
- Added authentication examples in examples/authentication-examples.ts
- Updated README with clear entry point documentation

Entry Points:
- /publish → Read-only publishing (MARVIN_SITE_CLIENT_TOKEN)
- /platform → Full CRUD admin (MARVIN_USER_TOKEN or session cookies)
- Default → Auth API + publishing (backwards compatible)

Migration:
- Publishing API users: Change import to '@inneropen/marvin-sdk/publish'
- Platform API users: Can now use createPlatformClient() with no args
  (reads MARVIN_USER_TOKEN from environment)

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>

# [2.0.0-next.21](https://github.com/inneropen/marvin-sdk/compare/v2.0.0-next.20...v2.0.0-next.21) (2026-07-12)


### Bug Fixes

* Guard all process.env access for browser compatibility ([c0b3d47](https://github.com/inneropen/marvin-sdk/commit/c0b3d47bf103e95e1ec1aee25cc1e4c0517bb113))

# [2.0.0-next.20](https://github.com/inneropen/marvin-sdk/compare/v2.0.0-next.19...v2.0.0-next.20) (2026-07-12)


### Features

* Rename entryTypes → renderers in publishing client, add isRendered flag ([b0f5ca2](https://github.com/inneropen/marvin-sdk/commit/b0f5ca2ba6a2c19d9a5bd24142c63f2c304bd67d))

# [2.0.0-next.19](https://github.com/inneropen/marvin-sdk/compare/v2.0.0-next.18...v2.0.0-next.19) (2026-07-12)


### Features

* Add entryTypes module to publishing client ([468fab1](https://github.com/inneropen/marvin-sdk/commit/468fab1102632cfb1670176fe8eeb0f2eaf8a6fd))

# [2.0.0-next.18](https://github.com/inneropen/marvin-sdk/compare/v2.0.0-next.17...v2.0.0-next.18) (2026-07-11)


### Features

* Add workspace export method ([dc36087](https://github.com/inneropen/marvin-sdk/commit/dc36087a5e559627c37ce6a6917c8499c5807dfd))

# [2.0.0-next.17](https://github.com/inneropen/marvin-sdk/compare/v2.0.0-next.16...v2.0.0-next.17) (2026-07-11)


### Bug Fixes

* **docs:** Fix MkDocs build errors in strict mode ([dd32cf6](https://github.com/inneropen/marvin-sdk/commit/dd32cf6229c981cb30b11508b9bff75530cac939)), closes [#assets--images](https://github.com/inneropen/marvin-sdk/issues/assets--images) [#assets-images](https://github.com/inneropen/marvin-sdk/issues/assets-images) [#metadata--seo](https://github.com/inneropen/marvin-sdk/issues/metadata--seo) [#metadata-seo](https://github.com/inneropen/marvin-sdk/issues/metadata-seo)

# [2.0.0-next.16](https://github.com/inneropen/marvin-sdk/compare/v2.0.0-next.15...v2.0.0-next.16) (2026-07-11)


### Bug Fixes

* Disable typedoc plugin in mkdocs.yml ([bb2971f](https://github.com/inneropen/marvin-sdk/commit/bb2971f6cdc1266b62640ee5387a1846dba9cbd4))

# [2.0.1] - 2026-07-11

## 🔒 Security Release - Enterprise-Grade Quality

**Status:** ✅ **Zero Known Vulnerabilities**

This release completes a comprehensive security audit that fixed **20 security and quality issues** across HIGH, MEDIUM, and LOW priority levels. The SDK now achieves enterprise-grade security posture with zero known vulnerabilities.

### 🔴 HIGH Priority Security Fixes (8)

#### Token & Data Protection
- **Token Exposure Prevention** - Added automatic sanitization of sensitive data in debug logs and error messages
  - Redacts: tokens, passwords, secrets, API keys, authorization headers, CSRF tokens, session IDs, cookies
  - Recursive sanitization for nested objects and arrays
  - Location: `src/core/http/HttpClient.ts`

- **Email Password Security** - Email passwords no longer returned in API responses (write-only)
  - Split email settings into read (`EmailSettings`) and write (`EmailSettingsUpdate`) types
  - Location: `src/platform/admin/system.ts`

#### Input Validation
- **Path Injection Prevention** - Validates all path parameters to prevent traversal attacks
  - Blocks: `..`, `/`, `\`, null bytes, excessive length (>255 chars)
  - Applied to all CRUD operations across platform modules
  - Location: `src/core/http/HttpClient.ts` + all platform modules

#### Network Security
- **Retry Logic** - Automatic exponential backoff for transient network failures
  - Default: 3 retries, 1s initial delay, 10s max delay
  - Configurable retry behavior
  - Retryable status codes: 408, 429, 500, 502, 503, 504
  - Location: `src/core/http/HttpClient.ts`

- **Request Timeout Limits** - Enforced maximum 2-minute timeout to prevent resource exhaustion
  - Location: `src/core/http/HttpClient.ts`

#### Authentication
- **CSRF Token Support** - Session authentication now supports CSRF token injection
  - `SessionAuth.setCsrfToken()` adds X-CSRF-Token header to all requests
  - Location: `src/core/auth/AuthStrategy.ts`

#### Type Safety
- **Eliminated `any` Types (HIGH priority)** - Replaced unsafe `any` types with proper interfaces
  - `UserRegistrationResponse`, `StartupInfo`, typed `WorkspacePreferences`
  - Locations: `auth.ts`, `admin/system.ts`, `workspaces.ts`

#### Form Security
- **Form Submission Validation** - Validates form data before submission
  - Size limit: 1MB maximum
  - XSS prevention: detects `<script>` tags
  - Structure validation
  - Location: `src/platform/forms.ts`

### 🟡 MEDIUM Priority Security Fixes (7)

#### Input Validation
- **Webhook URL Validation** - SSRF prevention for webhook endpoints
  - Validates URL format, blocks localhost/private IPs
  - Location: `src/platform/webhooks.ts`

- **Email Format Validation** - RFC 5322 compliant email validation
  - Comprehensive email format checking utility
  - Location: `src/core/validation.ts`

#### File Upload Security
- **File Upload Validation** - Comprehensive validation for asset uploads
  - Size limit: 10MB maximum
  - MIME type validation
  - Filename sanitization (removes path separators, null bytes)
  - Location: `src/platform/assets.ts`

#### Quality Improvements
- **Error Handling Guide** - Comprehensive documentation for consistent error patterns
  - Location: `ERROR_HANDLING_GUIDE.md`

- **Type Consolidation** - Eliminated duplicate `AuthToken` type definitions
  - Single source of truth in `types/index.ts`

- **Browser Compatibility** - Fixed browser environment detection for invite acceptance
  - Graceful degradation when crypto APIs unavailable
  - Location: `src/platform/invites.ts`

- **Data Model Fix** - Fixed typo: `update_at` → `updated_at` in email templates
  - Location: `src/platform/emailTemplates.ts`

### 🟢 LOW Priority Code Quality Improvements (5)

- **TODO Tracking** - Documented all TODOs in centralized tracking file
  - Location: `TODO.md`

- **Error Messages** - Improved error messages with actionable examples
  - Location: `src/config.ts`

- **Cache Type Safety** - Replaced `any` with `unknown` for cache values
  - Location: `src/core/cache.ts`

- **Cache Invalidation** - Added tag-based cache invalidation system
  - Location: `src/core/cache.ts`

- **Testing Strategy** - Created comprehensive testing guide
  - Security test examples, priority levels, coverage targets
  - Location: `TESTING.md`

### 📚 Documentation

New comprehensive documentation:
- **COMPLETE_SECURITY_AUDIT.md** - Full audit report (20 issues fixed)
- **SECURITY_FIXES_SUMMARY.md** - Key improvements and migration guide
- **SECURITY.md** - Security policy and vulnerability reporting
- **ERROR_HANDLING_GUIDE.md** - Error handling best practices
- **TESTING.md** - Testing strategy and security test examples
- **TODO.md** - Feature roadmap and backend-blocked features
- **src/core/validation.ts** - New validation utilities module

### 🔧 Technical Details

**Files Changed:** 33 total
- **New Files:** 7 documentation files, 1 validation module
- **Modified Files:** 25 core, platform, and admin modules

**Lines of Code:**
- Code: +800 lines (validation, retry logic, sanitization)
- Documentation: +2,500 lines
- Total: ~16,200 lines (+8% for security features)

### ⚙️ Migration

**No breaking changes!** All security fixes are backwards compatible.

Optional enhancements:
1. Enable CSRF protection for browser admin UIs
2. Configure retry behavior (optional)
3. Update email settings usage (passwords now write-only)

See [SECURITY_FIXES_SUMMARY.md](./SECURITY_FIXES_SUMMARY.md#migration-guide) for details.

### 🧪 Testing

Security test examples provided for:
- Path parameter validation
- Webhook SSRF prevention
- Email validation
- File upload validation
- Debug log sanitization
- Retry logic
- CSRF protection
- Form validation

See [TESTING.md](./TESTING.md) for complete testing guide.

### 🎯 Build Status

✅ TypeScript compilation: Successful  
✅ ESM build: Successful  
✅ CJS build: Successful  
✅ DTS build: Successful  
✅ No breaking changes  
✅ Backwards compatible

---

# [2.0.0-next.14](https://github.com/inneropen/marvin-sdk/compare/v2.0.0-next.13...v2.0.0-next.14) (2026-07-10)


### Features

* Print full JSON response in debug mode instead of preview ([943bfa9](https://github.com/inneropen/marvin-sdk/commit/943bfa9c00f71fe1baa48ee70b30b291be23d290))

# [2.0.0-next.13](https://github.com/inneropen/marvin-sdk/compare/v2.0.0-next.12...v2.0.0-next.13) (2026-07-10)


### Features

* Improve debug logging - show response data preview and mask tokens ([70c65bb](https://github.com/inneropen/marvin-sdk/commit/70c65bbea7b7ccf9542277e23611b390b8a441ae))

# [2.0.0-next.12](https://github.com/inneropen/marvin-sdk/compare/v2.0.0-next.11...v2.0.0-next.12) (2026-07-10)


### Features

* Improve error handling, add typed errors, and collection fallback helper ([8b6c41e](https://github.com/inneropen/marvin-sdk/commit/8b6c41ed451e84a159bb71b96edb45343d8fd7f1))

# [2.0.0-next.11](https://github.com/inneropen/marvin-sdk/compare/v2.0.0-next.10...v2.0.0-next.11) (2026-07-10)


### Bug Fixes

* Use PUBLISHING_TOKEN parameter name ([f0a505e](https://github.com/inneropen/marvin-sdk/commit/f0a505eaa80cfeaec440a187c99b505a794ea4f4))

# [2.0.0-next.10](https://github.com/inneropen/marvin-sdk/compare/v2.0.0-next.9...v2.0.0-next.10) (2026-07-10)


### Bug Fixes

* Map INNEROPEN_IO_TOKEN to GITHUB_TOKEN parameter ([7a35918](https://github.com/inneropen/marvin-sdk/commit/7a35918039a7a1cab1d8f7a7189c1a90e660ab1e))

# [2.0.0-next.9](https://github.com/inneropen/marvin-sdk/compare/v2.0.0-next.8...v2.0.0-next.9) (2026-07-10)


### Features

* Add automatic publishing to inneropen.io ([21da607](https://github.com/inneropen/marvin-sdk/commit/21da6072c421d24fe733eec2816bd64189551b00))

# [2.0.0-next.8](https://github.com/inneropen/marvin-sdk/compare/v2.0.0-next.7...v2.0.0-next.8) (2026-07-10)


### Bug Fixes

* Add /api prefix to email templates endpoints ([5a3abce](https://github.com/inneropen/marvin-sdk/commit/5a3abce61874840b63abf3b89c3b66de26950e35))

# [2.0.0-next.7](https://github.com/inneropen/marvin-sdk/compare/v2.0.0-next.6...v2.0.0-next.7) (2026-07-10)


### Bug Fixes

* Update email templates endpoints to /platform/workspaces/ ([d207b01](https://github.com/inneropen/marvin-sdk/commit/d207b014b1a135c57b8969ae8cd4c37165165e75))


### Features

* Add ScheduledTasksModule to Platform API ([7d0848c](https://github.com/inneropen/marvin-sdk/commit/7d0848c207df1a323944826f6ed84b7db9c41fc6))

# [2.0.0-next.6](https://github.com/inneropen/marvin-sdk/compare/v2.0.0-next.5...v2.0.0-next.6) (2026-07-09)


### Bug Fixes

* Remove Zod dependency from email templates module ([81fd2f6](https://github.com/inneropen/marvin-sdk/commit/81fd2f6843c3880db282c7b97c7154aaa2f284ab))


### Features

* Add email templates support to Marvin SDK ([0e9f272](https://github.com/inneropen/marvin-sdk/commit/0e9f27207fa2266e040ce33caa9b0ba8a2d8e0ea))

# [2.0.0-next.5](https://github.com/inneropen/marvin-sdk/compare/v2.0.0-next.4...v2.0.0-next.5) (2026-07-09)


### Features

* Regenerate SDK with publishing schema updates ([4d25f34](https://github.com/inneropen/marvin-sdk/commit/4d25f34f1333a7381f75f44f2940dd784594bdbb))
* Update PublishedCollectionSummary schema ([2e594b2](https://github.com/inneropen/marvin-sdk/commit/2e594b2a5065cdc592a8847542fedb80b05641c2))

# [2.0.0-next.4](https://github.com/inneropen/marvin-sdk/compare/v2.0.0-next.3...v2.0.0-next.4) (2026-07-09)


### Features

* Regenerate SDK schema with dataJson field ([3f923e9](https://github.com/inneropen/marvin-sdk/commit/3f923e95fd2a7a685cd62df60001581990d28ef0))

# [2.0.0-next.3](https://github.com/inneropen/marvin-sdk/compare/v2.0.0-next.2...v2.0.0-next.3) (2026-07-09)


### Features

* Add publish_at and expire_at fields to entry schemas ([4f2da7a](https://github.com/inneropen/marvin-sdk/commit/4f2da7a9bb1909a6af33a4019db104865beb6d99))

# [2.0.0-next.2](https://github.com/inneropen/marvin-sdk/compare/v2.0.0-next.1...v2.0.0-next.2) (2026-07-09)


### Bug Fixes

* Revert version to let semantic-release handle versioning ([cdfe4fd](https://github.com/inneropen/marvin-sdk/commit/cdfe4fd6be92fffa5375dd09e124cfcebec70b44))

# [2.0.0-next.1](https://github.com/inneropen/marvin-sdk/compare/v1.11.0-next.3...v2.0.0-next.1) (2026-07-09)


* feat!: Implement schema-driven entry types (v2.0.0) ([a424b23](https://github.com/inneropen/marvin-sdk/commit/a424b2389164d3fae220d72cb5519059a462e518))


### Bug Fixes

* Add schemaJson to EntryType create/update interfaces ([7f3c95a](https://github.com/inneropen/marvin-sdk/commit/7f3c95af403d9928217e39da2bbe5b8e178fc4b1))


### BREAKING CHANGES

* Replace contentMarkdown with schema-driven dataJson

- Add schemaJson to EntryType interface
- Add dataJson to Entry interface
- Deprecate contentMarkdown (remove in v3.0.0)
- Add field<T>(key) helper for type-safe field access
- Add comprehensive migration guide (MIGRATION-v2.md)
- Update CHANGELOG for v2.0.0 release

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>

# Changelog

All notable changes to the Marvin SDK will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2026-07-09

### 🚨 BREAKING CHANGES

This release introduces schema-driven entry types, a fundamental architectural change that transforms Marvin from a Markdown-centric CMS into a flexible, schema-driven content platform.

#### Removed
- **Primary content storage via `contentMarkdown`** has been replaced with schema-driven `dataJson`
  - `contentMarkdown` is now deprecated (still available for backward compatibility)
  - Will be fully removed in v3.0.0

#### Changed
- **Entry interface updated**:
  - Added `dataJson?: Record<string, unknown>` - Schema-driven content fields
  - Deprecated `contentMarkdown?: string` - Legacy markdown content
  - Updated `metadata` documentation to clarify use for non-schema metadata only

- **EntryType interface updated**:
  - Added `schemaJson?: Record<string, unknown>` - Schema definition for this entry type

#### Added
- **New Entry class methods**:
  - `field<T>(key: string): T | undefined` - Get specific field from dataJson
  - `fields: Record<string, unknown>` - Get all fields from dataJson
  - `dataJson` getter - Access schema-driven content

- **Schema-driven content support**:
  - 13 built-in field types: text, textarea, markdown, number, boolean, select, date, datetime, asset, asset-list, resource, resource-list, json
  - Field-level validation (required, min/max, pattern, options, etc.)
  - Type-safe field access via generics

### Migration Required

See [MIGRATION-v2.md](./MIGRATION-v2.md) for detailed migration instructions.

**Quick Summary:**

**Before (v1.x):**
```typescript
const entry = await client.entries.get('my-entry');
console.log(entry.contentMarkdown);
```

**After (v2.0.0):**
```typescript
const entry = await client.entries.get('my-entry');
const content = entry.field<string>('body'); // or entry.dataJson.body
```

### Backward Compatibility

- `contentMarkdown` is deprecated but still available in v2.0.0
- The backend automatically migrated all existing content: `contentMarkdown` → `dataJson.body`
- `contentMarkdown` will be removed in v3.0.0

---

## [1.11.0-next.3] - 2026-07-08

### Changed
- Updated platform API integration
- Improved type definitions

## [1.11.0-next.2] - 2026-07-07

### Added
- Platform API support (beta)
- Enhanced authentication options

## [1.10.0] - 2026-07-06

### Added
- Initial platform API endpoints
- Entry type management
- Collection ordering support

### Fixed
- Asset upload reliability improvements
- Error handling enhancements

---

## [1.0.0] - 2026-06-01

### Added
- Initial stable release
- Publishing API client
- Entry, Collection, Resource, and Asset support
- TypeScript type definitions
- Comprehensive examples and documentation

---

[2.0.0]: https://github.com/inneropen/marvin-sdk/compare/v1.11.0-next.3...v2.0.0
[1.11.0-next.3]: https://github.com/inneropen/marvin-sdk/compare/v1.11.0-next.2...v1.11.0-next.3
[1.11.0-next.2]: https://github.com/inneropen/marvin-sdk/compare/v1.10.0...v1.11.0-next.2
[1.10.0]: https://github.com/inneropen/marvin-sdk/compare/v1.0.0...v1.10.0
[1.0.0]: https://github.com/inneropen/marvin-sdk/releases/tag/v1.0.0
