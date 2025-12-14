import { isPlatformBrowser } from "@angular/common";
import {
  ApplicationRef,
  Component,
  DestroyRef,
  ElementRef,
  EnvironmentInjector,
  inject,
  input,
  OnInit,
  PLATFORM_ID,
  viewChild,
  viewChildren,
} from "@angular/core";
import { takeUntilDestroyed, toObservable } from "@angular/core/rxjs-interop";

import { Marker } from "@entities/map/models/marker";
import { Map, Overlay, View } from "ol";
import TileLayer from "ol/layer/Tile";
import { fromLonLat } from "ol/proj";
import { XYZ } from "ol/source";
import { SdwMarker } from "../marker/marker";
import { tap } from "rxjs";

@Component({
  selector: "sdw-map",
  imports: [SdwMarker],
  templateUrl: "./map.html",
  styleUrl: "./map.scss",
})
export class SdwMap implements OnInit {
  private platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private olMapHost = viewChild.required("olMapHost", {
    read: ElementRef<HTMLDivElement>,
  });
  private markerRefs = viewChildren(SdwMarker);
  private markerRefsObs = toObservable(this.markerRefs);
  private olMap: Map = null;

  readonly markers = input<Marker[]>([
    {
      icon: "hammer-sickle",
    },
  ]);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.olMap = new Map({
        target: this.olMapHost().nativeElement,
        layers: [
          new TileLayer({
            source: new XYZ({
              url: "https://serverror.github.io/IL2-Mission-Planner/tiles/stalingrad/{z}/{x}/{y}.png",
            }),
          }),
        ],
        view: new View({ center: [0, 0], zoom: 2 }),
      });

      this.markerRefsObs
        .pipe(
          tap((markers) => {
            markers.forEach((marker) => {
              // Создаем оверлей
              const markerOverlay = new Overlay({
                position: fromLonLat([37.6178, 55.7558]),
                positioning: "center-center",
                element: marker.elementRef.nativeElement,
                stopEvent: false,
              });

              // Добавляем оверлей на карту
              this.olMap.addOverlay(markerOverlay);
            });
          }),
          takeUntilDestroyed(this.destroyRef)
        )
        .subscribe();
    }
  }
}
