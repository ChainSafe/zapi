# Changelog

## [5.1.0](https://github.com/ChainSafe/zapi/compare/zapi-v5.0.1...zapi-v5.1.0) (2026-12-21)


### Features

* support a shared license file for native npm packages ([#101](https://github.com/ChainSafe/zapi/issues/101)) ([9119825](https://github.com/ChainSafe/zapi/commit/9119825c3623f67d4a5e966fd0ed76d853febd52))

## [5.0.1](https://github.com/ChainSafe/zapi/compare/zapi-v5.0.0...zapi-v5.0.1) (2026-12-17)


### Performance Improvements

* share the Zig global cache across build-artifacts targets ([#99](https://github.com/ChainSafe/zapi/issues/99)) ([f5fd755](https://github.com/ChainSafe/zapi/commit/f5fd7551874cf6b197d71a01a56ebaf57c3b4696))

## [5.0.0](https://github.com/ChainSafe/zapi/compare/zapi-v4.5.0...zapi-v5.0.0) (2026-12-02)


### ⚠ BREAKING CHANGES

* zapi now requires Zig 0.17.1.

### Miscellaneous Chores

* require Zig 0.17.1 ([#98](https://github.com/ChainSafe/zapi/issues/98)) ([b39ee42](https://github.com/ChainSafe/zapi/commit/b39ee428c849c495ebcf678fb855e4b0c322e425))
* support Zig 0.17.1 ([#96](https://github.com/ChainSafe/zapi/issues/96)) ([6456819](https://github.com/ChainSafe/zapi/commit/6456819e86a5d64e484ca817ee62055b45cbb64d))

## [4.5.0](https://github.com/ChainSafe/zapi/compare/zapi-v4.4.0...zapi-v4.5.0) (2026-11-16)


### Features

* add build variants ([#94](https://github.com/ChainSafe/zapi/issues/94)) ([05659c6](https://github.com/ChainSafe/zapi/commit/05659c62bd56f59fc90bfd884b29650153d65ab2))

## [4.4.0](https://github.com/ChainSafe/zapi/compare/zapi-v4.3.0...zapi-v4.4.0) (2026-11-13)


### Features

* **js:** add exact BigInt conversions, toI128LowBits and fromWords ([#91](https://github.com/ChainSafe/zapi/issues/91)) ([b56bf2d](https://github.com/ChainSafe/zapi/commit/b56bf2d85cc49d69e8923786b277ecaeddecb636))


### Performance Improvements

* use c allocator for shared io ([#92](https://github.com/ChainSafe/zapi/issues/92)) ([a736d8a](https://github.com/ChainSafe/zapi/commit/a736d8a15ba8c30820aee83b0062bd860cedc4d1))

## [4.3.0](https://github.com/ChainSafe/zapi/compare/zapi-v4.2.0...zapi-v4.3.0) (2026-10-31)


### Features

* support workspace-managed native publishing ([#88](https://github.com/ChainSafe/zapi/issues/88)) ([78ba34f](https://github.com/ChainSafe/zapi/commit/78ba34fc51a541f224e8e841b7f55b256c812c5e))

## [4.2.0](https://github.com/ChainSafe/zapi/compare/zapi-v4.1.0...zapi-v4.2.0) (2026-10-30)


### Features

* **js:** add js.scratch() per-call arena allocator ([#85](https://github.com/ChainSafe/zapi/issues/85)) ([ce2f063](https://github.com/ChainSafe/zapi/commit/ce2f063695c42a13181a5979e5f26dc66dfa983d))


### Bug Fixes

* resolve native packages from the addon wrapper ([#86](https://github.com/ChainSafe/zapi/issues/86)) ([8864e2a](https://github.com/ChainSafe/zapi/commit/8864e2a64a70c55b91e3fae29970c898bb1eeab3))

## [4.1.0](https://github.com/ChainSafe/zapi/compare/zapi-v4.0.0...zapi-v4.1.0) (2026-09-25)


### Features

* **js:** add exact u64 conversion ([#80](https://github.com/ChainSafe/zapi/issues/80)) ([7626863](https://github.com/ChainSafe/zapi/commit/762686334a737ebedde32bcb8cb4bbf451e918f2))
* **js:** add js.spawn async task DSL ([#76](https://github.com/ChainSafe/zapi/issues/76)) ([e60cca6](https://github.com/ChainSafe/zapi/commit/e60cca6aa633cb1f54feb9d7f74474997e22bfb2))

## [4.0.0](https://github.com/ChainSafe/zapi/compare/zapi-v3.1.0...zapi-v4.0.0) (2026-08-18)


### ⚠ BREAKING CHANGES

* isolate DSL class tags across addons ([#67](https://github.com/ChainSafe/zapi/issues/67))
* manage external buffer lifetime ([#66](https://github.com/ChainSafe/zapi/issues/66))
* require writable external buffer storage ([#58](https://github.com/ChainSafe/zapi/issues/58))

### Features

* add owned typed arrays ([#68](https://github.com/ChainSafe/zapi/issues/68)) ([b92c2de](https://github.com/ChainSafe/zapi/commit/b92c2de61a29d4198f4ef90aeb0e4786241d53fc))
* **js:** add exact u32 conversion ([#71](https://github.com/ChainSafe/zapi/issues/71)) ([d6b21e1](https://github.com/ChainSafe/zapi/commit/d6b21e193c9230d8da5fe4453331acfaff94396e))
* **js:** add typed array toArray ([#70](https://github.com/ChainSafe/zapi/issues/70)) ([ab42ab0](https://github.com/ChainSafe/zapi/commit/ab42ab08de92e1ea1f9f8a3f124e5c4bf55d564d))
* **js:** export module/namespace consts and enums ([#73](https://github.com/ChainSafe/zapi/issues/73)) ([76dc0db](https://github.com/ChainSafe/zapi/commit/76dc0dbaeb1ef904eb21f634a18419f07170da1d))


### Bug Fixes

* **dsl:** support class pointer arguments ([#50](https://github.com/ChainSafe/zapi/issues/50)) ([9dd2111](https://github.com/ChainSafe/zapi/commit/9dd211167c4774c5a79e3d6fd360c22adca0a138))
* harden N-API boundary against JS-triggerable memory bugs ([#60](https://github.com/ChainSafe/zapi/issues/60)) ([fff76f3](https://github.com/ChainSafe/zapi/commit/fff76f32b9b9b6e92991ab8045fe7562fa3a4552))
* isolate DSL class tags across addons ([#67](https://github.com/ChainSafe/zapi/issues/67)) ([3ab8c11](https://github.com/ChainSafe/zapi/commit/3ab8c11940c98c68ed4ea053a7196fb19381ade8))
* manage external buffer lifetime ([#66](https://github.com/ChainSafe/zapi/issues/66)) ([d134a6a](https://github.com/ChainSafe/zapi/commit/d134a6a5bc6f03583de28ef712d8df2ca834c83d))
* **napi:** receive raw pointer out parameters ([#57](https://github.com/ChainSafe/zapi/issues/57)) ([fde4a9a](https://github.com/ChainSafe/zapi/commit/fde4a9a10eee3fb270d26547137e975ed3df10b9))
* remove redundant platform check from musl detection ([#64](https://github.com/ChainSafe/zapi/issues/64)) ([0d4829c](https://github.com/ChainSafe/zapi/commit/0d4829c2f5847a14fff60ff70a6cdf4d65cb8a4e))
* require writable external buffer storage ([#58](https://github.com/ChainSafe/zapi/issues/58)) ([8fd898f](https://github.com/ChainSafe/zapi/commit/8fd898fc9d9edcd368e25f3fe3513915dd116461))
* restore registerDecls on Zig 0.16 ([#59](https://github.com/ChainSafe/zapi/issues/59)) ([7f3af3e](https://github.com/ChainSafe/zapi/commit/7f3af3e7f5710892d441c80593adb35d028a93de))


### Code Refactoring

* **js:** unify env lifecycle refcounting ([#53](https://github.com/ChainSafe/zapi/issues/53)) ([d3d5056](https://github.com/ChainSafe/zapi/commit/d3d50565382e30580def5c71f48f310fdf6246fa))


### Miscellaneous Chores

* define changelog sections for release-please ([#54](https://github.com/ChainSafe/zapi/issues/54)) ([1c5e7b4](https://github.com/ChainSafe/zapi/commit/1c5e7b4c4e668ce425d0877212d58c88efa8525a))
* update dev deps ([#74](https://github.com/ChainSafe/zapi/issues/74)) ([5121590](https://github.com/ChainSafe/zapi/commit/5121590175e1d5a5ba127f98ab3281f90df2e387))

## [3.1.0](https://github.com/ChainSafe/zapi/compare/zapi-v3.0.0...zapi-v3.1.0) (2026-07-10)


### Features

* support ARM64 musl targets ([#47](https://github.com/ChainSafe/zapi/issues/47)) ([0bf4375](https://github.com/ChainSafe/zapi/commit/0bf4375b36a91f24db13aedeefef71494f089666))

## [3.0.0](https://github.com/ChainSafe/zapi/compare/zapi-v2.2.0...zapi-v3.0.0) (2026-07-02)


### ⚠ BREAKING CHANGES

* error on non-DSL pub fn in exportModule ([#38](https://github.com/ChainSafe/zapi/issues/38))

### Features

* error on non-DSL pub fn in exportModule ([#38](https://github.com/ChainSafe/zapi/issues/38)) ([d72deb7](https://github.com/ChainSafe/zapi/commit/d72deb7612316d6900d8e7d20b7bfd6fdce37d13))
* **js:** add lifecycle-managed js.io() to the JS DSL ([#26](https://github.com/ChainSafe/zapi/issues/26)) ([fbb0801](https://github.com/ChainSafe/zapi/commit/fbb0801f3b96b3c4068ec2006638b2e0ae2dbe02))


### Bug Fixes

* fix UB in getValueBigintWords ([#40](https://github.com/ChainSafe/zapi/issues/40)) ([1dbe7c7](https://github.com/ChainSafe/zapi/commit/1dbe7c74968a4733555446bbf71293234b17f024))


### Performance Improvements

* **dsl:** skip placeholder pattern in materializeClassInstance ([#37](https://github.com/ChainSafe/zapi/issues/37)) ([35016d1](https://github.com/ChainSafe/zapi/commit/35016d1c94e13a0384f4cca542f1944352f3359a))

## [2.2.0](https://github.com/ChainSafe/zapi/compare/zapi-v2.1.0...zapi-v2.2.0) (2026-05-19)


### Features

* **dsl:** support static value fields on classes ([#35](https://github.com/ChainSafe/zapi/issues/35)) ([f28eb5c](https://github.com/ChainSafe/zapi/commit/f28eb5c02034030f5084c77d9cfc98669e5ce30c))

## [2.1.0](https://github.com/ChainSafe/zapi/compare/zapi-v2.0.0...zapi-v2.1.0) (2026-05-15)


### Features

* support create_external_arraybuffer ([#30](https://github.com/ChainSafe/zapi/issues/30)) ([a76b604](https://github.com/ChainSafe/zapi/commit/a76b60430da70950e16359d6f0896e92e44db282))


### Bug Fixes

* bump eval branch quota for BeaconStateView ([e522fa4](https://github.com/ChainSafe/zapi/commit/e522fa4beb5eacfb8ee0f9a964b435a88bb8f2ba))
* bump eval branch quota for BeaconStateView ([5cf7988](https://github.com/ChainSafe/zapi/commit/5cf7988a6c9870bf4a095e001bdc825940ca05a4))
* doc comments regarding safety for `Number.toU32()` ([4e74585](https://github.com/ChainSafe/zapi/commit/4e74585194233323cee83163431d7f96bb911ce4))
* doc comments regarding safety for `Number.toU32()` ([7d05b19](https://github.com/ChainSafe/zapi/commit/7d05b197ec50730b48d4e56ebc3e1d8e6fb43ac3))
* show correct error message ([#25](https://github.com/ChainSafe/zapi/issues/25)) ([baa58f5](https://github.com/ChainSafe/zapi/commit/baa58f57fc9c54132ceb168a2e4203c72169b90d))

## [2.0.0](https://github.com/ChainSafe/zapi/compare/zapi-v1.0.1...zapi-v2.0.0) (2026-04-28)


### ⚠ BREAKING CHANGES

* upgrade to Zig 0.16.0 ([#9](https://github.com/ChainSafe/zapi/issues/9))

### Features

* add memory alloc feature for typed-array ([#21](https://github.com/ChainSafe/zapi/issues/21)) ([56e6812](https://github.com/ChainSafe/zapi/commit/56e6812e7b660e8b0f315686cbfb5c095118f23a))


### Miscellaneous Chores

* upgrade to Zig 0.16.0 ([#9](https://github.com/ChainSafe/zapi/issues/9)) ([8e80f1c](https://github.com/ChainSafe/zapi/commit/8e80f1c24a93bbdba312d83e35944b361f3f807f))

## [1.0.1](https://github.com/ChainSafe/zapi/compare/zapi-v1.0.0...zapi-v1.0.1) (2026-04-21)


### Bug Fixes

* package url for provenance ([#17](https://github.com/ChainSafe/zapi/issues/17)) ([893a357](https://github.com/ChainSafe/zapi/commit/893a357e03cedfa0b47dd82f4a748068389cbb1b))

## [1.0.0](https://github.com/ChainSafe/zapi/compare/zapi-v0.1.0...zapi-v1.0.0) (2026-04-21)


### ⚠ BREAKING CHANGES

* use zapi namespace ([#12](https://github.com/ChainSafe/zapi/issues/12))

### Features

* add AsyncWork, allow Callback to error ([696fcba](https://github.com/ChainSafe/zapi/commit/696fcba6a52b2d4d5a938cb00e11eee8704c0f6f))
* add more napi features ([b719441](https://github.com/ChainSafe/zapi/commit/b719441b813b31c93fe6997be95a6bc7b2cf64b6))
* add Raw variant functions for callFunction, newInstance, makeCallback ([#8](https://github.com/ChainSafe/zapi/issues/8)) ([d3c86be](https://github.com/ChainSafe/zapi/commit/d3c86be360fb2f0a8bac0f927f9642e04234780a))
* add threadsafe function queue size default ([#4](https://github.com/ChainSafe/zapi/issues/4)) ([8aa5358](https://github.com/ChainSafe/zapi/commit/8aa535872ca0c3d332eeb327264190c0ab53fd10))
* add ThreadSafeFunction ([8ac058a](https://github.com/ChainSafe/zapi/commit/8ac058a4061b13e28b2f1ed9fa56b88881211cf3))
* add TypedarrayType.elementType ([cf01345](https://github.com/ChainSafe/zapi/commit/cf013457cdf0612a62a6d008d65505ff79e85596))
* add typescript management library ([89d87a8](https://github.com/ChainSafe/zapi/commit/89d87a89c02749596bc98411ddf12fe7456b1932))
* allow env and value params/return in callback ([32499ff](https://github.com/ChainSafe/zapi/commit/32499fff12e8d0e9c75ed77f65f78baa76a58603))
* better callback error name ([9c69292](https://github.com/ChainSafe/zapi/commit/9c69292e81822fc58fa4af3f4679cf78702790ee))
* CallbackInfo generic on argc ([5c2cd2a](https://github.com/ChainSafe/zapi/commit/5c2cd2a70715668e8b5d8565fdb53af123f37b8f))
* configurable napi version ([9aa9271](https://github.com/ChainSafe/zapi/commit/9aa92712b347fff6b7498146136839f78898fa3d))
* get/setInstanceData, add/removeEnvCleanupHook ([5f28202](https://github.com/ChainSafe/zapi/commit/5f2820278bc1d55e56bccdcbe854eafaae695d8f))
* **js:** add high-level DSL with JS-aligned types ([#11](https://github.com/ChainSafe/zapi/issues/11)) ([997b1fe](https://github.com/ChainSafe/zapi/commit/997b1fe8e3b21725ce67ed0e8e9e2900f9bbd7e9))
* make getLastErrorInfo safer ([281b326](https://github.com/ChainSafe/zapi/commit/281b3262bc6bfb77fc298ef65c921b19f7b709ef))
* more typesafe wrap ([2e6b7fa](https://github.com/ChainSafe/zapi/commit/2e6b7fa2c09af7dc3f3231ff5585ffd51bb6dba7))
* parallel target builds with concurrency control ([#3](https://github.com/ChainSafe/zapi/issues/3)) ([e91c11b](https://github.com/ChainSafe/zapi/commit/e91c11bbaa43006643102eb8e5609cf0b688c449))
* refresh ts code ([27ec2e9](https://github.com/ChainSafe/zapi/commit/27ec2e99dd19afb3538afc3cb9ae49b10091b830))
* remove Value.nullptr ([50da3b1](https://github.com/ChainSafe/zapi/commit/50da3b1e0d6e406a874f747336d13442e96414e4))
* throwLastErrorInfo ([f035c43](https://github.com/ChainSafe/zapi/commit/f035c436e6088e77e47037cebe5baf0164a15517))
* type-tag-aware unwrap and removeWrap ([#7](https://github.com/ChainSafe/zapi/issues/7)) ([c7f1e21](https://github.com/ChainSafe/zapi/commit/c7f1e21acf85013fee508c437113b8f41b9440f6))
* typesafe removeWrap ([61dbc38](https://github.com/ChainSafe/zapi/commit/61dbc3895e2f9c6f49393511938c4584d92a0b5f))
* untyped finalize hint ([4f8c9b1](https://github.com/ChainSafe/zapi/commit/4f8c9b19276704f25dab44ac80be975af048e657))
* use zapi namespace ([#12](https://github.com/ChainSafe/zapi/issues/12)) ([5a51cf2](https://github.com/ChainSafe/zapi/commit/5a51cf21121372451bd56af97db896f474bce384))
* Value.isPromise ([e604d49](https://github.com/ChainSafe/zapi/commit/e604d494d632d8c3bc72d3320688313aba963fe5))


### Bug Fixes

* allow createFunction data to be null ([9120421](https://github.com/ChainSafe/zapi/commit/9120421f704ce5c0e7ec1c894b7274eb27c7c031))
* allow undefined symbols during build time ([#1](https://github.com/ChainSafe/zapi/issues/1)) ([085c03b](https://github.com/ChainSafe/zapi/commit/085c03b1aeabf2489e25cab18455d342e342ebab))
* buggy arraybuffer / buffer creation ([f820a6e](https://github.com/ChainSafe/zapi/commit/f820a6e2c1eade08edbe0faf108f8b3dd1805dd8))
* callFunction bug ([ca9e2fc](https://github.com/ChainSafe/zapi/commit/ca9e2fcfd6d8fe8fd641e3da752ede9bb2373f1f))
* fatalError return type ([4a83d97](https://github.com/ChainSafe/zapi/commit/4a83d97eb11004f0dca41572f54a3be2f9398d54))
* remove yarn files ([c02bf9f](https://github.com/ChainSafe/zapi/commit/c02bf9fb9ecc4aa28afe6ef4e71ed68587377e5a))
* safer callback handling and argument validation ([#5](https://github.com/ChainSafe/zapi/issues/5)) ([223afa5](https://github.com/ChainSafe/zapi/commit/223afa5ecafb277edcf3d73e9c5a8c70516d34e0))
* safer integer conversion and external buffer support ([#6](https://github.com/ChainSafe/zapi/issues/6)) ([ff0f0c8](https://github.com/ChainSafe/zapi/commit/ff0f0c85fee58245d9be035a65d6f94795814a8b))
* throw*Error type fixes ([354e36d](https://github.com/ChainSafe/zapi/commit/354e36d4f52c0f79ca34ad588700c423b2ee3988))
* use createRequire ([7d4f5fd](https://github.com/ChainSafe/zapi/commit/7d4f5fdc710bf628ff328d5c92033ad832cc7b6e))
* use napi_version option ([fe1589c](https://github.com/ChainSafe/zapi/commit/fe1589c322aab857eb1fa8e28baae8e8dbcfd393))
* various bugs ([ed2af49](https://github.com/ChainSafe/zapi/commit/ed2af49093bf4faeb36076d15c8272d8001b15a4))
