import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContantList } from './contant-list';

describe('ContantList', () => {
  let component: ContantList;
  let fixture: ComponentFixture<ContantList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContantList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContantList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
