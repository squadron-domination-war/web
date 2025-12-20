import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type Icon =
  | 'air-force'
  | 'binoculars'
  | 'help'
  | 'oil-drum'
  | 'allied-star'
  | 'field-gun'
  | 'info'
  | 'position-marker'
  | 'anti-aircraft-gun'
  | 'hamburger-menu'
  | 'jerrycan'
  | 'steam-locomotive'
  | 'balkenkreuz'
  | 'hammer-sickle'
  | 'magnifying-glass'
  | 'windsock';

@Component({
  selector: 'sdw-icon',
  standalone: true,
  templateUrl: './icon.html',
  styleUrls: ['./icon.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SdwIcon {
  iconName = input.required<Icon>();
}
