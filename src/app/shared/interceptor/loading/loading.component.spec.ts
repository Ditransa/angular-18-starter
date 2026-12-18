import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoadingService } from '@core/common/services/services/loading.service';

import { LoadingComponent } from './loading.component';

describe('LoadingComponent', () => {
  let component: LoadingComponent;
  let fixture: ComponentFixture<LoadingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoadingComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LoadingComponent);
    component = fixture.componentInstance;
    fixture.autoDetectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the overlay only while loading', async () => {
    const service = TestBed.inject(LoadingService);
    const host: HTMLElement = fixture.nativeElement;
    expect(host.querySelector('.loading-overlay')).toBeNull();

    service.show();
    await fixture.whenStable();
    expect(host.querySelector('.loading-overlay')?.textContent).toContain('Cargando...');

    service.hide();
    await fixture.whenStable();
    expect(host.querySelector('.loading-overlay')).toBeNull();
  });

  it('should stop receiving loading changes after destruction', () => {
    const service = TestBed.inject(LoadingService);
    service.show();
    expect(component.loading).toBeTrue();

    fixture.destroy();
    service.hide();
    expect(component.loading).toBeTrue();
  });
});
