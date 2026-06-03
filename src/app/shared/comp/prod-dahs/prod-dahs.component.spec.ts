import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProdDahsComponent } from './prod-dahs.component';

describe('ProdDahsComponent', () => {
  let component: ProdDahsComponent;
  let fixture: ComponentFixture<ProdDahsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProdDahsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProdDahsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
