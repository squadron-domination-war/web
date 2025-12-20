import { Route } from '@angular/router';
import { ROUTER_CONFIG } from '../entities/router/router.config';
import { SdwMap } from '../features/map/map/map';
import { SdwPanel } from '../features/panel/panel';
import { StatisticsPage } from '../pages/statistics';
import { RegistrationProfilePage } from '../pages/registration-profile';
import { AboutPage } from '../pages/about';

export const appRoutes: Route[] = [
  {
    path: ROUTER_CONFIG.root.path,
    outlet: ROUTER_CONFIG.root.outlets.left.name,
    component: SdwPanel,
  },
  {
    path: ROUTER_CONFIG.root.path,
    outlet: ROUTER_CONFIG.root.outlets.center.name,
    component: SdwMap,
  },
  {
    path: ROUTER_CONFIG.root.path,
    outlet: ROUTER_CONFIG.root.outlets.right.name,
    component: SdwPanel,
  },
  {
    path: 'statistics',
    component: StatisticsPage,
  },
  {
    path: 'registration-profile',
    component: RegistrationProfilePage,
  },
  {
    path: 'about',
    component: AboutPage,
  },
];
