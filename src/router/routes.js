import DashboardInnerMain from '../dashboard/dashboard/dashboard';
import Widgets from '../dashboard/widgets/widgets';
import ElementorTemplates from '../dashboard/elementor_templates/elementor_templates';
import UpgradeNow from '../dashboard/upgrade_now/upgrade_now';
import Settings from '../dashboard/settings/settings';
import Listing from '../dashboard/listing/listing';
import ThemeBuilder from '../dashboard/theme_builder/theme_builder';
import MoreProducts from '../dashboard/more_products/more_products';
import Performance from '../dashboard/performance/performance';
import RollBack from '../dashboard/rollback_plugin/rollback';
import Whitelabel from '../dashboard/whitelabel/whitelabel';
import CodeEditor from '../dashboard/code_editor/code_editor';
import Activate_PRO from '../dashboard/activate_pro/activate_pro';
import Extension from '../dashboard/extension/extension';

const routes = [
  {
    path: '/',
    element: <DashboardInnerMain />
  },
  {
    path: '/widgets',
    element: <Widgets />
  },
  {
    path: '/elementor_templates',
    element: <ElementorTemplates />
  },
  {
    path: '/upgrade_now',
    element: <UpgradeNow />
  },
  {
    path: '/activate_pro',
    element: <Activate_PRO />
  },
  {
    path: '/settings',
    element: <Settings />
  },
  {
    path: '/listing',
    element: <Listing />
  },
  {
    path: '/theme_builder',
    element: <ThemeBuilder />
  },
  {
    path: '/more_products',
    element: <MoreProducts />
  },
  {
    path: '/performance',
    element: <Performance />
  },
  {
    path: '/rollback_plugin',
    element: <RollBack />
  },
  {
    path: '/whitelabel',
    element: <Whitelabel />
  },
  {
    path: '/Custom_CSS_JS',
    element: <CodeEditor />
  },
  {
    path: '/extension',
    element: <Extension />
  },
  {
    path: '*',
    element: <DashboardInnerMain />
  },
];

export default routes;