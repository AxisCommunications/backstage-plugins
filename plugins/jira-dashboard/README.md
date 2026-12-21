# Jira Dashboard plugin

Welcome to the Jira Dashboard plugin!

![project-card](https://github.com/AxisCommunications/backstage-plugins/blob/main/plugins/jira-dashboard/media/project-card.png)

## Introduction

The **Jira Dashboard** plugin allows you to fetch and display Jira issues for your entity. You get quickly access to issue summaries to achieve better task visibility and more efficient project management. The issue overview that is provided can be customized to display the information that is relevant for your entity, by defining Jira filters and components.

This plugin supports both **Jira Software** and **Jira Cloud**.

By default, the issue views that are provided are **incoming issues**, **open issues** and **assigned to you**.

## Jira Dashboard backend

You **need** to set up the [Jira Dashboard Backend](https://github.com/AxisCommunications/backstage-plugins/blob/main/plugins/jira-dashboard-backend) plugin before you move forward with any of these steps if you haven't already.

## Getting Started

1. First, install the plugin into your app:

```bash
# From your Backstage root directory
yarn --cwd packages/app add @axis-backstage/plugin-jira-dashboard
```

2. Then, modify your entity page in `EntityPage.tsx` to include the `EntityJiraDashboardContent` component and the `isJiraDashboardAvailable` function. Both are exported from the plugin. The example below show how you can add the plugin to the `defaultEntityPage`:

```tsx
// In packages/app/src/components/catalog/EntityPage.tsx
import { EntityJiraDashboardContent, isJiraDashboardAvailable } from '@axis-backstage/plugin-jira-dashboard';

const defaultEntityPage = (
  <EntityLayout.Route
    if={isJiraDashboardAvailable}
    path="/jira-dashboard"
    title="Jira Dashboard"
  >
    <EntityJiraDashboardContent />
  </EntityLayout.Route>
  ...
);
```

OPTIONAL: The function `isJiraDashboardAvailable` checks for the annotation `jira.com`. You can choose to check for another annotation by passing the prop `annotationPrefix` into the function. If you do this, be sure you've set the [optional annotationPrefix value](https://github.com/AxisCommunications/backstage-plugins/blob/main/plugins/jira-dashboard-backend#configuration-details) in the backend config to the same string. See example below.

```tsx
// In packages/app/src/components/catalog/EntityPage.tsx
import { EntityJiraDashboardContent, isJiraDashboardAvailable } from '@axis-backstage/plugin-jira-dashboard';

const defaultEntityPage = (
  <EntityLayout.Route
    if={entity => isJiraDashboardAvailable(entity, 'jira')}
    path="/jira-dashboard"
    title="Jira Dashboard"
  >
    <EntityJiraDashboardContent />
  </EntityLayout.Route>
  ...
);
```

### Homepage component - user issues list (optional)

List of user issues on the homepage can be enabled by this code in your `app/src/components/home/Homepage.tsx` :

![user-issues-list.png](media%2Fuser-issues-list.png)

```tsx
import { JiraUserIssuesViewCard } from '@axis-backstage/plugin-jira-dashboard';
import { Link } from '@backstage/ui';
// ...

<Grid item xs={12} md={6}>
  <JiraUserIssuesViewCard
    footerActions={
      <Link
        href="https://our-jira-server/issues"
        target="_blank"
        rel="noopener noreferrer"
      >
        Open in Jira
      </Link>
    }
  />
</Grid>;

// ...
```

Optionally, you can provide the `maxResults`, `tableOptions`, and `tableStyle` properties to the JiraUserIssuesViewCard for further customization. Example:

```tsx
import { JiraUserIssuesViewCard } from '@axis-backstage/plugin-jira-dashboard';
import { Link } from '@backstage/ui';
// ...

<Grid item xs={12} md={6}>
  <JiraUserIssuesViewCard
    footerActions={
      <Link
        href="https://our-jira-server/issues"
        target="_blank"
        rel="noopener noreferrer"
      >
        Open in Jira
      </Link>
    }
    maxResults={30} // default is 15
    tableOptions={{
      toolbar: true, // default is false
      search: true, // default is false
      paging: true, // default is true
      pageSize: 15, // default is 10
    }}
    tableStyle={{
      padding: '5px', // default is 0px
      overflowY: 'auto', // default is auto
      width: '95%', // default is 100%
    }}
  />
</Grid>;

// ...
```

You can also optionally supply a filterName property that corresponds to a filter defined in the [defaultFilters](https://github.com/AxisCommunications/backstage-plugins/tree/main/plugins/jira-dashboard-backend#configuration-1) section of the app-config.yaml file for this particular Jira instance. Example:

```tsx
import { JiraUserIssuesViewCard } from '@axis-backstage/plugin-jira-dashboard';
import { Link } from '@backstage/ui';
// ...

<Grid item xs={12} md={6}>
  <JiraUserIssuesViewCard
    footerActions={
      <Link
        href="https://our-jira-server/issues"
        target="_blank"
        rel="noopener noreferrer"
      >
        Open in Jira
      </Link>
    }
    maxResults={30} // default is 15
    filterName="Unresolved"
  />
</Grid>;

// ...
```

```yaml
jiraDashboard:
  annotationPrefix: jira
  instances:
    - name: default
      token: ...
      baseUrl: https://<team>.atlassian.net/rest/api/3/
      defaultFilters:
        - name: 'Unresolved'
          shortName: 'Unresolved'
          query: 'status != Done AND status != Decline ORDER BY updated DESC, priority DESC'
```

Note that the list of user issues is limited by permissions defined for the [JIRA_TOKEN](https://github.com/AxisCommunications/backstage-plugins/blob/main/plugins/jira-dashboard-backend/README.md#configuration-details) used by backend.
The username is being extracted from the user's email or created as a combination of user entity `metadata.name` and [JIRA_EMAIL_SUFFIX](https://github.com/AxisCommunications/backstage-plugins/blob/main/plugins/jira-dashboard-backend/README.md#configuration-details) ([see function `getAssigneUser`](/plugins/jira-dashboard-backend/src/filters.ts) for more information).

### Integration with the Catalog

To enable the Jira Dashboard plugin for your entity, the entity yaml must have the following annotation:

```yaml
apiVersion: backstage.io/v1alpha1
kind: Component
metadata:
  # ...
  annotations:
    jira.com/project-key: value # Single Jira project key
    # Or if your component is part of multiple Jira projects, you can specify multiple project keys by providing a comma-separated list
    jira.com/project-key: abc,bcd,def # Comma-separated list of Jira project keys
```

### Custom JQL Annotation

To fully customize which issues are displayed in the Jira Dashboard for your entity, you can use the `jira.com/jql` annotation.  
This annotation lets you specify any [Jira Query Language (JQL)](https://support.atlassian.com/jira-service-management-cloud/docs/use-advanced-search-with-jira-query-language-jql) query, giving you complete control over the issue filtering. Only issues matching your custom JQL will be shown.

**Example:**

```yaml
apiVersion: backstage.io/v1alpha1
kind: Component
metadata:
  annotations:
    jira.com/jql: component = OurProject AND Affected = 1.1
```

### Optional annotations

If you want to track specific components or filters for your entity, you can add the optional annotations `components` and `filters-ids`. You can specify an endless number of Jira components or filters. A separate Jira issues table will be displayed for each component or filter you specify.

If your Jira project does not use "New" as status for incoming issues, you can set `incomingIssuesStatus` for the Jira instance in `app-config.yaml`, or override it for a single entity through the `incoming-issues-status` annotation. The annotation takes precedence over the configured value.

In case of multiple Jira instances being used, specify the instance by prefixing the `jira.com/project-key` with `instance-name/` (defaulting to `"default"`).

```yaml
apiVersion: backstage.io/v1alpha1
kind: Component
metadata:
  # ...
  annotations:
    jira.com/project-key: another-instance/value # The key of the Jira project to track for this entity, or Comma-separated list of Jira project keys optionally prefixed with the instance name
    jira.com/components: component,component,component # Jira component name separated with a comma. The Roadie Backstage Jira Plugin Jira annotation `/component` is also supported here by default
    jira.com/filter-ids: 12345,67890 # Jira filter id separated with a comma
    jira.com/incoming-issues-status: Incoming # The name of the status for incoming issues in Jira. Default: New
```

### New Frontend System (Alpha)

The Jira Dashboard plugin also has support for the [new alpha frontend system](https://backstage.io/docs/frontend-system/). Here is how you can set it up:

1. First, install the plugin into your app:

```bash
# From your Backstage root directory
yarn --cwd packages/app add @axis-backstage/plugin-jira-dashboard
```

2. [OPTIONAL - only needed if not using [feature discovery](https://backstage.io/docs/frontend-system/architecture/app#feature-discovery)] [Install the plugin](https://backstage.io/docs/frontend-system/building-apps/index#install-features-manually) by updating `app/arc/App.tsx` to include the plugin in the features block during app creation:

```tsx
import { createApp } from '@backstage/frontend-app-api';
import jiraPlugin from '@axis-backstage/plugin-jira-dashboard/alpha';

...
const app = createApp({
  features: [
    ...,
    jiraPlugin,
    ],
});
export default app.createRoot();
```

3. [OPTIONAL - only needed if not using [feature discovery](https://backstage.io/docs/frontend-system/architecture/app#feature-discovery)] [Configure the extension](https://backstage.io/docs/frontend-system/building-apps/configuring-extensions) inside `app-config.yaml` to include the entity-content:

```tsx
app:
  extensions:
    - entity-content:jira-dashboard/entity
```

The plugin also contributes a `home-page-widget:jira-dashboard/user-issues`
extension to the new frontend system's Home plugin. With feature discovery it
is available automatically. Its legacy card options can be configured in
`app-config.yaml`:

```yaml
app:
  extensions:
    - home-page-widget:jira-dashboard/user-issues:
        config:
          title: My Jira Issues
          maxResults: 30
          filterName: Unresolved
          bottomLink:
            link: https://our-jira-server/issues
            title: Open in Jira
          tableOptions:
            toolbar: true
            search: true
            paging: true
            pageSize: 15
          tableStyle:
            padding: 5px
            overflowY: auto
            width: 95%
```

The Home plugin must be installed in the app for the widget to have a homepage
attachment point.

## Local development

From the repository root, run `yarn workspace @axis-backstage/plugin-jira-dashboard start`
to launch the standalone New Frontend System dev app at `http://localhost:3000`.
Open a fixture component in the catalog and select **Jira Dashboard** to explore
the multi-project, single-project, and Jira Cloud examples. To see the user
issues demos, change the catalog **Kind** filter to **User**, open **Demo Jira
User**, and select **Jira User Issues**. The project card and issue table demos
are still available in the sidebar. No catalog or Jira backend is required.

## Layout

The issue overview is located under the tab "Jira Dashboard" on the entity page. The overview displays information about the specific Jira project, and then renders one table for each type of issue view. In each view you can see the priority, assignee and status for that issue.

![overview](https://github.com/AxisCommunications/backstage-plugins/blob/main/plugins/jira-dashboard/media/overview.png)

![quickview](https://github.com/AxisCommunications/backstage-plugins/blob/main/plugins/jira-dashboard/media/quick-view.png)
