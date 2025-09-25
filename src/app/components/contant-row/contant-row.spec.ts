import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContantRow } from './contant-row';

describe('ContantRow', () => {
  let component: ContantRow;
  let fixture: ComponentFixture<ContantRow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContantRow]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContantRow);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
