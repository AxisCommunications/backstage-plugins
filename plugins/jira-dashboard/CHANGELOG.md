# @axis-backstage/plugin-jira-dashboard

## 3.0.0

### Major Changes

- ef59dd9: **Breaking:** Replace the deprecated `bottomLinkProps` prop on `JiraUserIssuesCard` with `footerActions`, allowing consumers to provide Backstage UI footer content directly.
- ef59dd9: Migrate Jira Dashboard to Backstage UI. Cards, tabs, links, now use Backstage UI components.
  
  The migration removes the `@mui/material` and `@mui/styles` direct dependencies, but keeping using MUI tables.
  
  **Breaking:** Consumers must install and configure `@backstage/ui`.

## 2.4.1

### Patch Changes

- 6a30651: Updated to Backstage 1.54.6
- Updated dependencies [6a30651]
  - @axis-backstage/plugin-jira-dashboard-common@1.15.4

## 2.4.0

### Minor Changes

- 1caa15e: Add a configurable Jira user issues homepage widget for the new frontend system and isolate the alpha entrypoint from legacy frontend APIs.

### Patch Changes

- b7492ab: Updated to Backstage 1.53.1
- Updated dependencies [b7492ab]
  - @axis-backstage/plugin-jira-dashboard-common@1.15.3

## 2.3.6

### Patch Changes

- 2569fb1: Updated to Backstage 1.52.1
- Updated dependencies [2569fb1]
  - @axis-backstage/plugin-jira-dashboard-common@1.15.2

## 2.3.5

### Patch Changes

- eb1c16f: Fixed missing name on ApiBlueprint in alpha export, resolving crash when manually registering the plugin via createApp features array
- 8ce6673: Updated lodash dependency, updated tests to use msw 2.

## 2.3.4

### Patch Changes

- 798d79d: Fix `config:check --strict` failures caused by a schema collision between the frontend and backend Jira Dashboard config schemas. The frontend plugin no longer re-declares the `jiraDashboard` config key; it relies on the backend's schema, which already exposes `annotationPrefix` to the frontend.

## 2.3.3

### Patch Changes

- 36858a7: Bumped to backstage 1.50.2
- Updated dependencies [36858a7]
  - @axis-backstage/plugin-jira-dashboard-common@1.15.1

## 2.3.2

### Patch Changes

- 6799f1b: Removed the `ContentHeader` (with `SupportButton`) and the wrapping `Content` component from `JiraDashboardContent` to align the layout with other plugins in this repo.
- 6799f1b: Fixes missing spacing between the project card and issue table cards in the Jira Dashboard.

## 2.3.1

### Patch Changes

- 199bd49: Fix critical security vulnerabilities by upgrading Backstage dependencies:

  **Security Fixes:**

  - Fixed CVE-2025-8101 (High Severity) in linkifyjs/linkify-react by upgrading @backstage/core-components from ^0.18.4 to ^0.18.6
  - Fixed CVE-2026-24046 (High Severity) - UNIX Symbolic Link Following in @backstage/backend-plugin-api by upgrading from ^1.6.0 to ^1.6.2
  - Fixed CVE-2026-24047 (High Severity) - Symlink Attack in @backstage/backend-defaults by upgrading from ^0.14.0 to ^0.15.1
  - Fixed SNYK-JS-QS-14724253 (High Severity) - Allocation of Resources Without Limits or Throttling in qs by adding resolution to ^6.14.1

  **Additional Package Upgrades:**
  Upgraded packages to versions that depend on patched Backstage core packages:

  - @backstage/plugin-mcp-actions-backend: ^0.1.6 → ^0.1.8
  - @backstage/plugin-search-backend: ^2.0.9 → ^2.0.11
  - @backstage/plugin-techdocs-backend: ^2.1.3 → ^2.1.4
  - @backstage/backend-test-utils: ^1.10.2 → ^1.10.4 (in jira-dashboard-backend and readme-backend)

  **Code Improvements:**

  - Removed redundant @backstage/backend-defaults imports from production code paths in backend plugins (jira-dashboard-backend, readme-backend, statuspage-backend)

## 2.3.0

### Minor Changes

- 7d98ad2: Bumped to backstage 1.46.2

### Patch Changes

- Updated dependencies [7d98ad2]
  - @axis-backstage/plugin-jira-dashboard-common@1.15.0

## 2.2.3

### Patch Changes

- 68f822b: To provide a better overview in the Jira Dashboard tables, cell style has been adjusted.

## 2.2.2

### Patch Changes

- Updated dependencies [4258139]
  - @axis-backstage/plugin-jira-dashboard-common@1.14.2

## 2.2.1

### Patch Changes

- 276e489: Fix for the Jira dashboard plugin when an assignee has no name field.
- Updated dependencies [276e489]
  - @axis-backstage/plugin-jira-dashboard-common@1.14.1

## 2.2.0

### Minor Changes

- db452c4: Updated to Backstage v1.42.5

### Patch Changes

- db452c4: Mark the `jiraDashboard` config as optional.
- Updated dependencies [db452c4]
  - @axis-backstage/plugin-jira-dashboard-common@1.14.0

## 2.1.0

### Minor Changes

- 70256ff: Add jql annotation to the Jira plugins to allow fully customization of the issues displayed in the Jira Dashboard

### Patch Changes

- Updated dependencies [70256ff]
  - @axis-backstage/plugin-jira-dashboard-common@1.13.0

## 2.0.0

### Major Changes

- a04b26a: Introduce a profile card that appears when hovering over an assignee's name in any table within the Jira Dashboard.

### Minor Changes

- 818c231: The dashboard should automatically adjust its layout based on the screen size. Cards should maintain a minimum width for readability and stack into a single-column layout if they don't fit side by side. There should be no horizontal scrolling or broken layouts on smaller screens

## 1.20.0

### Minor Changes

- 86c01b7: Bumped to Backstage 1.40

### Patch Changes

- Updated dependencies [86c01b7]
  - @axis-backstage/plugin-jira-dashboard-common@1.12.0

## 1.19.0

### Minor Changes

- 15f1ee8: Support Multiple Jira Project Cards in Tabbed View

### Patch Changes

- Updated dependencies [15f1ee8]
  - @axis-backstage/plugin-jira-dashboard-common@1.11.0

## 1.18.0

### Minor Changes

- e1f7899: The `EntityJiraDashboardContent` component accepts `tableOptions` as a prop, allowing for enhanced table configuration and customization.

## 1.17.0

### Minor Changes

- cc468bd: New frontend system now only applies Jira tab to entities with the correct annotation, reading from config to grab the right prefix.

## 1.16.0

### Minor Changes

- ede8341: Updated to Backstage v1.36.1.

### Patch Changes

- Updated dependencies [ede8341]
  - @axis-backstage/plugin-jira-dashboard-common@1.10.0

## 1.15.0

### Minor Changes

- b3b6065: Adds ability to use an optional provided Jira filter defined in app-config for JiraUserIssuesViewCard

## 1.14.3

### Patch Changes

- 66bac1a: Added tableOptions and tableStyle props to JiraUserIssuesCard for customization ability

## 1.14.2

### Patch Changes

- d166111: Add the "config.d.ts" file to the "files" in package.json.

## 1.14.1

### Patch Changes

- 82161b3: Fixed so JiraDashboard content can read config value from app-config file.

## 1.14.0

### Minor Changes

- a5a12f8: Jira Dashboard Table - Table Options - missing property

  - quick fix - missing passing tableOptions to Jira issues Table component

## 1.13.5

### Patch Changes

- 95a21f0: Jira Dashboard Table - Added support for table options property

  - now you have options to make the table also pageable, hide toolbar etc.
  - for Jira Dashboard Card the table is pageable now by default

## 1.13.4

### Patch Changes

- 7fbce31: Export `jiraDashboardApiRef` and `JiraDashboardClient` for manual registration of the
  api.

## 1.13.3

### Patch Changes

- 4204413: Dependency updates

## 1.13.2

### Patch Changes

- 060bcf6: Check if the `issues` field is set before use
- Updated dependencies [060bcf6]
  - @axis-backstage/plugin-jira-dashboard-common@1.9.1

## 1.13.1

### Patch Changes

- a5c7b33: Extracted the table component from JiraUserIssuesViewCard into an exported component JiraUserIssuesTable, and added styling options to the table (or its outer Card) to adapt it more freely

## 1.13.0

### Minor Changes

- 18fba21: Add support for multiple Jira instances

### Patch Changes

- Updated dependencies [18fba21]
- Updated dependencies [18fba21]
  - @axis-backstage/plugin-jira-dashboard-common@1.9.0

## 1.12.0

### Minor Changes

- 39b1dbf: Add support for multiple Jira instances

### Patch Changes

- Updated dependencies [39b1dbf]
  - @axis-backstage/plugin-jira-dashboard-common@1.8.0

## 1.11.0

### Minor Changes

- d3129c0: Adding jql query to support links within JiraTable title

### Patch Changes

- Updated dependencies [d3129c0]
  - @axis-backstage/plugin-jira-dashboard-common@1.7.0

## 1.10.0

### Minor Changes

- 89498d5: Adding filters to the Jira Table

## 1.9.0

### Minor Changes

- 9bc46fc: Tweaking columns in JiraTable

  - Columns definitions are separated to be reusable
  - Priority column title shortened to 'P', and added a tooltip with full name, priority indicated by original Jira icon

- 9bc46fc: New component - JiraUserIssuesCardView - listing user issues view for current logged user

### Patch Changes

- Updated dependencies [9bc46fc]
  - @axis-backstage/plugin-jira-dashboard-common@1.6.0

## 1.8.1

### Patch Changes

- 911d8e2: fix rendering discovered since 1.3.0

## 1.8.0

### Minor Changes

- 6b87d44: Add peer dependencies (react-router-dom, material-ui/core, types/react)

## 1.7.0

### Minor Changes

- 6889f99: Add react-dom as a peer-dependency

### Patch Changes

- 68fed13: Make entity content appear on components & groups only by default in new FE system

## 1.6.0

### Minor Changes

- 6fd284d: Updated to Backstage v1.30.1.

### Patch Changes

- Updated dependencies [6fd284d]
  - @axis-backstage/plugin-jira-dashboard-common@1.5.0

## 1.5.0

### Minor Changes

- 95e7ef8: Adds support for Backstage's new frontend system, available via the `/alpha` sub-path export.

## 1.4.0

### Minor Changes

- 0b948ea: Generate pluginIds for plugins and bumping @backstage/cli

### Patch Changes

- Updated dependencies [0b948ea]
  - @axis-backstage/plugin-jira-dashboard-common@1.4.0

## 1.3.0

### Minor Changes

- e416aff: Adding Priority Column to the Jira Table

### Patch Changes

- Updated dependencies [e416aff]
  - @axis-backstage/plugin-jira-dashboard-common@1.3.0

## 1.2.0

### Minor Changes

- 916589b: Bumped Backstage to v.27.7 and removed the TechRadar plugin since it was not used and caused problems with the new version.

### Patch Changes

- Updated dependencies [916589b]
  - @axis-backstage/plugin-jira-dashboard-common@1.2.0

## 1.1.0

### Minor Changes

- 0ec1f12: Created the incoming-issues-annotation to make it possible for users to define Jira status for Incoming issues other than "New". Made some smaller refactoring in filter.ts to create better consistency among functions.

### Patch Changes

- Updated dependencies [0ec1f12]
  - @axis-backstage/plugin-jira-dashboard-common@1.1.0

## 1.0.2

### Patch Changes

- 0535af4: Bumped backstage dependencies to match 1.26.0
- Updated dependencies [0535af4]
  - @axis-backstage/plugin-jira-dashboard-common@1.0.1

## 1.0.1

### Patch Changes

- 12f407b: Changed assignee font size in JiraTable to 14px so it would match the other text in the component.

## 1.0.0

### Major Changes

- 517c68a: Update default project lead name from 'key' to 'displayName' for clarity and consistency Additionally, this commit introduces provisions for displaying the image of the assignee, enhancing the user interface and providing visual context alongside the assignee's display name.

### Patch Changes

- 5457a70: Added the url pathname as part of the base URL for all links to Jira. This because Jira Server have additional path in the Jira base URl and links were broken.
- Updated dependencies [517c68a]
  - @axis-backstage/plugin-jira-dashboard-common@1.0.0

## 0.7.4

### Patch Changes

- f3203e9: Fix dependencies in published packages

## 0.7.3

### Patch Changes

- c108b55: Refactor: Update default project lead name from 'key' to 'displayName' for clarity and consistency.

## 0.7.2

### Patch Changes

- ae965c0: Fix broken workspace dependencies

## 0.7.1

### Patch Changes

- ccae506: The scroll behavior on JiraTable have been set to auto, in order to only display the scrollbar if it is used. Otherwise, it is hidden.

## 0.7.0

### Minor Changes

- 33497c0: Dashboard and Avatar backend APIs adjusted to consume entityRef as /:kind/:namespace/:name. Fixes a 404 routing issue where a proxy like oauth2Proxy could decode the URI encoded path parameter /:entityRef known to contain the reserved path delimiter '/'.

## 0.6.2

### Patch Changes

- 050e48d: Replace all Mui Grid v1 with v2

## 0.6.1

### Patch Changes

- 0613d84: Updated the notes in the README.md about backend installation and setup in Jira Dashboard plugin and README plugin
- b445aaa: Update @mui & @emotion dependencies

## 0.6.0

### Minor Changes

- 97f5bf4: Created optional ANNOTATION_PREFIX config in backend to make it possible to define custom annotations. The jira.com annotation is still used if no config value is provided. Also removed check for annotation in frontend and only return error message 'Could not fetch Jira Dashboard content for defined project key' if no Jira data is returned from backend.

### Patch Changes

- Updated dependencies [97f5bf4]
  - @axis-backstage/plugin-jira-dashboard-common@0.4.0

## 0.5.0

### Minor Changes

- 08961a1: Bump to react v.18 in app and plugins, and updated dependencies. "peer" is now react 18 + 17. Removed react v. 16.13.1

## 0.4.0

### Minor Changes

- 864d983: Bumped Backstage version to v.1.22.0

### Patch Changes

- 27da24e: Added information about documentation and support to the SupportButton
- Updated dependencies [864d983]
  - @axis-backstage/plugin-jira-dashboard-common@0.3.0

## 0.3.0

### Minor Changes

- 23ff76a: Bumped Backstage version to v.1.21.0 in whole monorepo
- df948b1: Bumped Jira Dashboard frontend plugin to use Material UI v.5 components. Made necessary changes to the code.

### Patch Changes

- Updated dependencies [23ff76a]
  - @axis-backstage/plugin-jira-dashboard-common@0.2.0

## 0.2.0

### Minor Changes

- a67c963: Bumped Backstage to version 1.20.3

### Patch Changes

- 9cf5ab1: Added support for Jira Cloud by handling the case of missing category name or assignee name. Also added data to be able to test with Jira Cloud in standalone server.
- Updated dependencies [9cf5ab1]
  - @axis-backstage/plugin-jira-dashboard-common@0.1.1
