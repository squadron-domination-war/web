import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SdwMarker } from './marker';

describe('Marker', () => {
  let component: SdwMarker;
  let fixture: ComponentFixture<SdwMarker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SdwMarker]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SdwMarker);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
