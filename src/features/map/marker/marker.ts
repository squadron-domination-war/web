import { Component, ElementRef, inject, input } from '@angular/core';
import { Marker } from '@entities/map/models/marker';
import { SdwIcon } from '@shared/ui';

@Component({
  selector: 'sdw-marker',
  imports: [SdwIcon],
  templateUrl: './marker.html',
  styleUrl: './marker.scss',
})
export class SdwMarker {
  readonly elementRef = inject(ElementRef);
  readonly marker = input.required<Marker>();
}
