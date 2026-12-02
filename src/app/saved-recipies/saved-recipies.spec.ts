import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SavedRecipies } from './saved-recipies';

describe('SavedRecipies', () => {
  let component: SavedRecipies;
  let fixture: ComponentFixture<SavedRecipies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SavedRecipies],
    }).compileComponents();

    fixture = TestBed.createComponent(SavedRecipies);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
