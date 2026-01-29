import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PnfPage } from './pnf-page';

describe('PnfPage', () => {
  let component: PnfPage;
  let fixture: ComponentFixture<PnfPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PnfPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PnfPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
