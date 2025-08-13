import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LobFlowComponent } from './lob-flow.component';

describe('LobFlowComponent', () => {
  let component: LobFlowComponent;
  let fixture: ComponentFixture<LobFlowComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LobFlowComponent]
    });
    fixture = TestBed.createComponent(LobFlowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
