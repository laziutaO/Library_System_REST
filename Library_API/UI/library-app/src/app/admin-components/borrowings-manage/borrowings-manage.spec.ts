import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BorrowingsManage } from './borrowings-manage';

describe('BorrowingsManage', () => {
  let component: BorrowingsManage;
  let fixture: ComponentFixture<BorrowingsManage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BorrowingsManage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BorrowingsManage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
