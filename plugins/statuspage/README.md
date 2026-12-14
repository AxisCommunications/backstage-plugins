# Statuspage.io plugin

Welcome to the Statuspage.io plugin!

## Introduction

The **Statuspage** plugin allows you to embedd https://statuspage.io components, component groups and dashboards in Backstage.

There is a React-card, `<StatuspageEntityCard />`, that is suitable for the Entity component/service overview page:

![entity-card](https://github.com/AxisCommunications/backstage-plugins/blob/main/plugins/statuspage/media/entity-card.png)

And also one card, `<StatuspagePage name="myinstance"/>`, for easy integration of a complete Statuspage. This component is _not_ dependent
on the `useEntity()`-hook, making it easy to integrate on the Home-page (or some other portal).

![full-status](https://github.com/AxisCommunications/backstage-plugins/blob/main/plugins/statuspage/media/full-status.png)

## Note

You will **need** to also perform the installation instructions in [Statuspage Backend](https://github.com/AxisCommunications/backstage-plugins/blob/main/plugins/statuspage-backend) in order for this plugin to work.

The plugin uses Backstage UI in both frontend systems and requires React 18 and React Router 6.30.2 or later in the 6.x series. If your app does not already load the Backstage UI stylesheet, add `@backstage/ui` to the app's dependencies and import `@backstage/ui/css/styles.css` once in the app entry point.

## Getting Started

1. First, install the plugin into your app:

```bash
# From your Backstage root directory
yarn --cwd packages/app add @axis-backstage/plugin-statuspage
```

1. Setup the API-factory.

```ts
// packages/app/src/apis.ts:

createApiFactory({
    api: statuspageApiRef,
    deps: {
      discoveryApi: discoveryApiRef,
      fetchApi: fetchApiRef,
    },
    factory: ({ discoveryApi, fetchApi }) =>
      new StatuspageClient({ discoveryApi, fetchApi }),
  }),

```

1. Setup configuration

```yaml
statuspage:
  - name: mystatuspageinstance
    pageid: abc123foo456
    token: ${STATUSPAGE_TOKEN}
    link: https://<your statuspage>.statuspage.io # Optional
```

If you have access to the Statuspage.io dashboard, your page ID is usually visible in the URL when you're logged in and managing your page. Look for a segment in the URL that appears after `/manage/pages/`. The format usually looks something like `https://manage.statuspage.io/pages/YOUR_PAGE_ID`.

1. Then, modify your entity page in `EntityPage.tsx` to include the `StatuspageEntityComponent` component and the `isStatuspageAvailable` function. Both are exported from the plugin. The example below show how you can add the plugin to the `defaultEntityPage`:

```tsx
// In packages/app/src/components/catalog/EntityPage.tsx
import { StatuspageEntityComponent, isStatuspageAvailable } from '@axis-backstage/plugin-statuspage';

const defaultEntityPage = (
      <EntitySwitch>
        <EntitySwitch.Case if={isStatuspageAvailable}>
          <Grid item xs={12}>
            <StatuspageEntityCard />
          </Grid>
        </EntitySwitch.Case>
      </EntitySwitch>
  ...
);
```

### Integration with the Catalog

To enable the StatuspageEntityCard for your entity, the entity yaml must have the following annotation:

```yaml
apiVersion: backstage.io/v1alpha1
kind: Component
metadata:
  # ...
  annotations:
    statuspage.io/components: instance:component_id,component_id,component_id # Jira component name separated with a comma
```

The `instance` here is the `statuspage.instance.nam` config value.

The `component_id` could be the id of either a component or a component group. This can be found in your statuspage.io management interface:

![component_id](https://github.com/AxisCommunications/backstage-plugins/blob/main/plugins/statuspage/media/component_id.png)

### Setup a complete StatuspagePage with all components

```tsx
// In packages/app/src/App.tsx:

<Route path="/statuspage" element={<StatuspagePage name="myid" />} />
```

## New Frontend System

1. First, install the plugin into your app:

```bash
# From your Backstage root directory
yarn --cwd packages/app add @axis-backstage/plugin-statuspage
```

2. If [feature discovery](https://backstage.io/docs/frontend-system/architecture/app/#feature-discovery) is enabled in your app, the plugin will be automatically discovered. If not, add it manually:

```ts
// packages/app/src/App.tsx
import statuspagePlugin from '@axis-backstage/plugin-statuspage/alpha';

const app = createApp({
  features: [
    // ...
    statuspagePlugin,
  ],
});
```

3. Configure the statuspage instance name for the page extension in `app-config.yaml`:

```yaml
# app-config.yaml
app:
  extensions:
    - page:statuspage:
        config:
          name: mystatuspageinstance
```

The `StatuspageEntityCard` is automatically added to entity pages via the `entity-card:statuspage` extension. No additional wiring in `EntityPage.tsx` is needed. The entity annotation setup remains the same — see [Integration with the Catalog](#integration-with-the-catalog) above.

## Development

Run `yarn start` from the plugin directory and select **Statuspage** in the sidebar to open the [standalone dashboard](http://localhost:3000/statuspage). It uses mock components and groups and does not require a backend.
To preview the **Service Status** entity card, open [Example Service](http://localhost:3000/catalog/default/component/example-service) in the dev catalog.
