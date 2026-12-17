# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- added `filterObject` to object library


## [1.0.0] - 2026-12-10

### Added

- added `getByDotSeparatedPath` to newly created object library
- added `throwIf` to assert library

### Changed

- Move array utilities to separate library

### Breaking Changes

- Existing imports of array utilities from "@maykin-ui/client-common/format" may break. in such cases: please import
  from "@maykin-ui/client-common/array" instead.

