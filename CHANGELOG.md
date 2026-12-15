# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [2.3.1](https://github.com/MapColonies/config-server/compare/v2.3.0...v2.3.1) (2026-12-15)


### Dependency Updates

* upgrade schemas to 1.30.0 ([#186](https://github.com/MapColonies/config-server/issues/186)) ([170b8c7](https://github.com/MapColonies/config-server/commit/170b8c7d3da7524c54bf2529313f452cef0cf67e))

## [2.3.0](https://github.com/MapColonies/config-server/compare/v2.2.2...v2.3.0) (2026-12-15)


### Features

* **global:** upgrade to express 5 and replace openapi-helpers ([#184](https://github.com/MapColonies/config-server/issues/184)) ([940e84e](https://github.com/MapColonies/config-server/commit/940e84eb1ce4c8286f7393c66b641ed9562e99da))


### Bug Fixes

* survive database connections dropped by the server ([#182](https://github.com/MapColonies/config-server/issues/182)) ([a3a6a57](https://github.com/MapColonies/config-server/commit/a3a6a579eb1b571d3627d09ad4a3d5de5e24f06f))


### Dependency Updates

* upgrade schemas to 1.29.0 ([#185](https://github.com/MapColonies/config-server/issues/185)) ([daf755e](https://github.com/MapColonies/config-server/commit/daf755e0479950c5327fb5d9e943a4a623969d66))

## [2.2.2](https://github.com/MapColonies/config-server/compare/v2.2.1...v2.2.2) (2026-08-06)


### Helm Changes

* ingress template MAPCO-10574 ([#177](https://github.com/MapColonies/config-server/issues/177)) ([048be5d](https://github.com/MapColonies/config-server/commit/048be5d79efdebe46b5366308deb89f05290299a))


### Dependency Updates

* update mclabels and added criticality ([#180](https://github.com/MapColonies/config-server/issues/180)) ([398d9b1](https://github.com/MapColonies/config-server/commit/398d9b16194e855f5d1cd935fa2f519fa834d962))

## [2.2.1](https://github.com/MapColonies/config-server/compare/v2.2.0...v2.2.1) (2026-06-03)


### Helm Changes

* fix ca ([#161](https://github.com/MapColonies/config-server/issues/161)) ([1f1f77f](https://github.com/MapColonies/config-server/commit/1f1f77f59879a50259bc77074491484fec34a960))


### Dependency Updates

* upgrades schemas to 1.21.0 ([#176](https://github.com/MapColonies/config-server/issues/176)) ([4b1cd63](https://github.com/MapColonies/config-server/commit/4b1cd636ee6e02056268c4de336308be550e15ec))

## [2.2.0](https://github.com/MapColonies/config-server/compare/v2.1.0...v2.2.0) (2026-03-24)


### Features

* config full endpoint ([#146](https://github.com/MapColonies/config-server/issues/146)) ([f8b67ea](https://github.com/MapColonies/config-server/commit/f8b67ea0960e5c2f39c08ab6cc2fa768ca1fb992))
* removed the cache from the full config endpoint ([#151](https://github.com/MapColonies/config-server/issues/151)) ([1c5cd73](https://github.com/MapColonies/config-server/commit/1c5cd73b2658d0b2eff5590274639c85cdde7cc9))


### Helm Changes

* fix secretRef in deployment ([#155](https://github.com/MapColonies/config-server/issues/155)) ([38ba46c](https://github.com/MapColonies/config-server/commit/38ba46ca694c461a399d286cd2321a24662c78f8))
* remove object types from names ([#154](https://github.com/MapColonies/config-server/issues/154)) ([f50a14d](https://github.com/MapColonies/config-server/commit/f50a14d1385f139c9cc8cc4117a13c3d1d873f63))
* update mclabels structure in values.yaml ([#149](https://github.com/MapColonies/config-server/issues/149)) ([7c0fe6f](https://github.com/MapColonies/config-server/commit/7c0fe6f15261c53ac18c2276548e085c7a82d99d))


### Dependency Updates

* upgraded schemas to 1.18 ([#153](https://github.com/MapColonies/config-server/issues/153)) ([f3d3da6](https://github.com/MapColonies/config-server/commit/f3d3da619092d8f8d40038fd83b70785b62c729d))


### Code Refactoring

* moved to eslint-config 8 and fixed errors ([#152](https://github.com/MapColonies/config-server/issues/152)) ([5d6bb62](https://github.com/MapColonies/config-server/commit/5d6bb6251c4ec4fee167984f7bc1ed1734cad2ce))

## [2.1.0](https://github.com/MapColonies/config-server/compare/v2.0.7...v2.1.0) (2026-02-02)


### Features

* add lock mechanism MAPCO-9472 ([#144](https://github.com/MapColonies/config-server/issues/144)) ([8aef090](https://github.com/MapColonies/config-server/commit/8aef0904b0caf9f7fe5070ebe75b78241d025149))
* add support for hashing and not modified requests MAPCO-9471 ([#142](https://github.com/MapColonies/config-server/issues/142)) ([553efe3](https://github.com/MapColonies/config-server/commit/553efe39563b2cd7348a8473557e96d4450e0c53))
* new schema endpoints ([#145](https://github.com/MapColonies/config-server/issues/145)) ([1247cd3](https://github.com/MapColonies/config-server/commit/1247cd34ed2c48ac4e139c518f8fbeb78c1713f7))
* updated with the newest version of map-colonies packages ([#140](https://github.com/MapColonies/config-server/issues/140)) ([158a010](https://github.com/MapColonies/config-server/commit/158a01069f5e8f36d8f1ab3fe118494c3442269f))


### Bug Fixes

* add DB connection check to liveness route MAPCO-8134 ([#143](https://github.com/MapColonies/config-server/issues/143)) ([7abcce5](https://github.com/MapColonies/config-server/commit/7abcce57b08f5b4a6c50a6cccf8cbe5f5754eb39))
* delete unnecessary pluses ([7abcce5](https://github.com/MapColonies/config-server/commit/7abcce57b08f5b4a6c50a6cccf8cbe5f5754eb39))

## [2.0.7](https://github.com/MapColonies/config-server/compare/v2.0.6...v2.0.7) (2026-01-19)


### Bug Fixes

* versioning ([#138](https://github.com/MapColonies/config-server/issues/138)) ([d4a89c0](https://github.com/MapColonies/config-server/commit/d4a89c0ead5b0cabcd16e65a3caa8effd3516b89))

## [2.0.6](https://github.com/MapColonies/config-server/compare/v2.0.5...v2.0.6) (2026-01-18)


### Helm Changes

* upgrade mclabels ([#133](https://github.com/MapColonies/config-server/issues/133)) ([bf4ede9](https://github.com/MapColonies/config-server/commit/bf4ede923817c5973f5a9893410a9669549bdfbe))


### Dependency Updates

* bump drizzle-orm from 0.40.1 to 0.41.0 ([#90](https://github.com/MapColonies/config-server/issues/90)) ([25cbc60](https://github.com/MapColonies/config-server/commit/25cbc608d55b7ff2f3b605841484ea45e4e18b2f))

## [2.0.5](https://github.com/MapColonies/config-server/compare/v2.0.4...v2.0.5) (2025-09-14)


### Dependency Updates

* update @map-colonies/schemas to version 1.13.0 ([#128](https://github.com/MapColonies/config-server/issues/128)) ([6195a77](https://github.com/MapColonies/config-server/commit/6195a7799612a26faaf73f28663540738ff13ca1))

## [2.0.4](https://github.com/MapColonies/config-server/compare/v2.0.3...v2.0.4) (2025-07-20)


### Dependency Updates

* update schemas version ([#125](https://github.com/MapColonies/config-server/issues/125)) ([e3de7c2](https://github.com/MapColonies/config-server/commit/e3de7c294b30c9b23afcf27d216e08c41d8821ea))

## [2.0.3](https://github.com/MapColonies/config-server/compare/v2.0.2...v2.0.3) (2025-07-16)


### Dependency Updates

* upgraded schemas to 1.12.1 ([#123](https://github.com/MapColonies/config-server/issues/123)) ([76124cd](https://github.com/MapColonies/config-server/commit/76124cd34bad808c0909ba71f1bd93d6ff1839f0))

## [2.0.2](https://github.com/MapColonies/config-server/compare/v2.0.1...v2.0.2) (2025-07-09)


### Bug Fixes

* add limit to the latest migration ([#119](https://github.com/MapColonies/config-server/issues/119)) ([99708b3](https://github.com/MapColonies/config-server/commit/99708b3992d4c376e0770de2b60e4c55890dd187))


### Helm Changes

* remove environment ([#121](https://github.com/MapColonies/config-server/issues/121)) ([7e20d02](https://github.com/MapColonies/config-server/commit/7e20d02b545fde9e1ac9566f1d003e99fc67be2d))

## [2.0.1](https://github.com/MapColonies/config-server/compare/v2.0.0...v2.0.1) (2025-07-09)


### Helm Changes

* update mc-labels ([#116](https://github.com/MapColonies/config-server/issues/116)) ([5bb624b](https://github.com/MapColonies/config-server/commit/5bb624b8bb0de1db4fac26589ca13b1466ce45ff))

## [2.0.0](https://github.com/MapColonies/config-server/compare/v1.4.1...v2.0.0) (2025-07-07)


### ⚠ BREAKING CHANGES

* added schemaId to ref ([#114](https://github.com/MapColonies/config-server/issues/114))

### Features

* added schemaId to ref ([#114](https://github.com/MapColonies/config-server/issues/114)) ([a4d942a](https://github.com/MapColonies/config-server/commit/a4d942af1bc5ce2790103f73a0840b484d222e98))
* enable discriminator in AJV schema validation ([#112](https://github.com/MapColonies/config-server/issues/112)) ([c5c15e7](https://github.com/MapColonies/config-server/commit/c5c15e74ef138db63ca4a893deb3fb858ad70614))

## [1.4.1](https://github.com/MapColonies/config-server/compare/v1.4.0...v1.4.1) (2025-06-26)


### Helm Changes

* use mc-labels-and-annotations ([#108](https://github.com/MapColonies/config-server/issues/108)) ([96b8c39](https://github.com/MapColonies/config-server/commit/96b8c39cf22305000234fe9bd63de75f2e2c3da1))


### Dependency Updates

* update schema version ([#110](https://github.com/MapColonies/config-server/issues/110)) ([33533af](https://github.com/MapColonies/config-server/commit/33533afc31c81fdf4b087d345c57677c256da49e))

## [1.4.0](https://github.com/MapColonies/config-server/compare/v1.3.1...v1.4.0) (2025-04-15)


### Features

* extend validator keywords to include 'x-env-format' ([#85](https://github.com/MapColonies/config-server/issues/85)) ([c719fa4](https://github.com/MapColonies/config-server/commit/c719fa416b7b31e7422810d496e0e0423ec0f4cc))


### Dependency Updates

* bump @map-colonies/schemas to version 1.6.0 ([#97](https://github.com/MapColonies/config-server/issues/97)) ([6b9b86b](https://github.com/MapColonies/config-server/commit/6b9b86b94e1479a557d381d172e59962d4da4d80))

## [1.3.1](https://github.com/MapColonies/config-server/compare/v1.3.0...v1.3.1) (2025-03-30)


### Build System

* add missing husky copy to dockerfile ([d527c81](https://github.com/MapColonies/config-server/commit/d527c816d76dea70c4eb5ec4e15c4a0ab24b00fa))

## [1.3.0](https://github.com/MapColonies/config-server/compare/v1.2.3...v1.3.0) (2025-03-30)


### Features

* modernize ([#84](https://github.com/MapColonies/config-server/issues/84)) ([5dc7b92](https://github.com/MapColonies/config-server/commit/5dc7b929b64dab75533d440ad1aabe70244a50a2))


### Helm Changes

* comment image tag ([#82](https://github.com/MapColonies/config-server/issues/82)) ([e4d454d](https://github.com/MapColonies/config-server/commit/e4d454ddcdab3cce42b9452961fe94bdf43ba99b))


### Dependency Updates

* bump @map-colonies/schemas in the schemas group ([#86](https://github.com/MapColonies/config-server/issues/86)) ([6703069](https://github.com/MapColonies/config-server/commit/6703069410d0c13d8ac5861ef89bae280f1db628))

## [1.2.3](https://github.com/MapColonies/config-server/compare/v1.2.2...v1.2.3) (2025-02-12)


### Build System

* update config ui tag ([#79](https://github.com/MapColonies/config-server/issues/79)) ([0334eec](https://github.com/MapColonies/config-server/commit/0334eec920b05771fa337c7ef7703d040274ec80))

## [1.2.2](https://github.com/MapColonies/config-server/compare/v1.2.1...v1.2.2) (2025-01-30)


### Build System

* upgrade node to 22 ([#75](https://github.com/MapColonies/config-server/issues/75)) ([727fba0](https://github.com/MapColonies/config-server/commit/727fba04c714d869b0113bd3105502a7c4974042))

## [1.2.1](https://github.com/MapColonies/config-server/compare/v1.2.0...v1.2.1) (2025-01-29)


### Reverts

* trigger release-please ([3709689](https://github.com/MapColonies/config-server/commit/37096899d16ee7c10374cff1fc2d4888332c4700))

## [1.2.0](https://github.com/MapColonies/config-server/compare/v1.1.1...v1.2.0) (2024-12-19)


### Features

* added typescript paths ([#67](https://github.com/MapColonies/config-server/issues/67)) ([8e1f267](https://github.com/MapColonies/config-server/commit/8e1f2676acca53e92de04d890307f20adaaf78bf))
* default configs ([#64](https://github.com/MapColonies/config-server/issues/64)) ([701d003](https://github.com/MapColonies/config-server/commit/701d0034108ef67896160746d0b6c923ce217d34))


### Bug Fixes

* changed ref replacement loop not to break on root ref ([#63](https://github.com/MapColonies/config-server/issues/63)) ([a857d5f](https://github.com/MapColonies/config-server/commit/a857d5f59584881aa2f84b03fd7e2b729d360efe))

### [1.1.1](https://github.com/MapColonies/config-server/compare/v1.1.0...v1.1.1) (2024-11-28)

## [1.1.0](https://github.com/MapColonies/config-server/compare/v1.0.1...v1.1.0) (2024-10-30)


### Features

* logs pass ([#57](https://github.com/MapColonies/config-server/issues/57)) ([3d2fc0e](https://github.com/MapColonies/config-server/commit/3d2fc0e56a38c04436981d56a39483552d973919))
* tracing pass ([#58](https://github.com/MapColonies/config-server/issues/58)) ([95134b5](https://github.com/MapColonies/config-server/commit/95134b53eeec9c66f717ca791ee43237b0ad5ba3))

### [1.0.1](https://github.com/MapColonies/config-server/compare/v1.0.0...v1.0.1) (2024-10-27)


### Bug Fixes

* changed schema bundle to dereference ([#51](https://github.com/MapColonies/config-server/issues/51)) ([4be6da0](https://github.com/MapColonies/config-server/commit/4be6da0fa000c40d5c6ab5fc2caf13e97f67a60f))
* express metrics works ([#54](https://github.com/MapColonies/config-server/issues/54)) ([f96e053](https://github.com/MapColonies/config-server/commit/f96e053ec62af1f2ce44b48589022fa5f0a2810c))
* when schema is not found in post config correct http code is returned ([#50](https://github.com/MapColonies/config-server/issues/50)) ([cec662a](https://github.com/MapColonies/config-server/commit/cec662a9f0081178b745415265b46c2b9cf35725))

## 1.0.0 (2024-10-13)


### Features

* added is latest ([#36](https://github.com/MapColonies/config-server/issues/36)) ([29eb92b](https://github.com/MapColonies/config-server/commit/29eb92be674f2ff8d0b51726fd90e95b6d0fa380))
* added pattern validation for config name ([d979f08](https://github.com/MapColonies/config-server/commit/d979f089b128a1174266b93d5c4767f4c170081e))
* added sorting to get configs request ([#40](https://github.com/MapColonies/config-server/issues/40)) ([238b742](https://github.com/MapColonies/config-server/commit/238b7427b0d06bf18e7ff01785601774d2624e6a))
* capabilities endpoint ([#2](https://github.com/MapColonies/config-server/issues/2)) ([5f553ce](https://github.com/MapColonies/config-server/commit/5f553cef84b04257d9981a78bea27bbfdc530754))
* config endpoints ([#3](https://github.com/MapColonies/config-server/issues/3)) ([31de474](https://github.com/MapColonies/config-server/commit/31de47456d1b08ce18c27c9aac15d01977603de5))
* config refs ([#16](https://github.com/MapColonies/config-server/issues/16)) ([78c392d](https://github.com/MapColonies/config-server/commit/78c392d5d4fbad2564cb481f3bb82f24c4f6cd68))
* implemented schema endpoints ([#1](https://github.com/MapColonies/config-server/issues/1)) ([02ccad7](https://github.com/MapColonies/config-server/commit/02ccad79a866e50439204a9667f1911febe47cc2))
* server is now deployable ([#48](https://github.com/MapColonies/config-server/issues/48)) ([5b97014](https://github.com/MapColonies/config-server/commit/5b97014a243511cdf48ed384cb9baf9aa3ad67f9))
* upgraded json schema version to 2019-09 ([#45](https://github.com/MapColonies/config-server/issues/45)) ([684e7d4](https://github.com/MapColonies/config-server/commit/684e7d4de36c7fa5dfb01db2d2f10ae79abdfdf4))


### Bug Fixes

* changed configname pattern so sequential dashes are prohibited ([1f4bdcf](https://github.com/MapColonies/config-server/commit/1f4bdcfa5c360c63fafe3e16683450f8577dbbc6))
* fixed incorrect id in schematree request ([#25](https://github.com/MapColonies/config-server/issues/25)) ([8dd35cc](https://github.com/MapColonies/config-server/commit/8dd35cc5cd2a151a70d9ad130c249a26c51e7770))
* query was incorrect ([#31](https://github.com/MapColonies/config-server/issues/31)) ([e11ad9d](https://github.com/MapColonies/config-server/commit/e11ad9d18639f58e8d2421887094ffb33212102d))
* separated the schema cache between dereferenced and non dereferenced schemas ([#27](https://github.com/MapColonies/config-server/issues/27)) ([5523da3](https://github.com/MapColonies/config-server/commit/5523da3f002d497341cd19a7f50b6a98ea1fff2c))
* support ref in object root and not return 500 ([#41](https://github.com/MapColonies/config-server/issues/41)) ([93318f2](https://github.com/MapColonies/config-server/commit/93318f24984a53afa24e5a1ce7f1e32e4ea1b070))
* when schema of previous version is different error is thrown ([#33](https://github.com/MapColonies/config-server/issues/33)) ([8a76558](https://github.com/MapColonies/config-server/commit/8a765581cb946d5f9f9db08fba6ceb70c3437d30))
