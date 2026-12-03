import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { ListViewComponent } from './ListView';

const Units = ['A Coy', 'B Coy', 'C Coy'];

@Component({
  imports: [ListViewComponent],
  template: `
    <ListView class="click-enabled" [ItemSource]="Units" [IsItemClickEnabled]="true" (ItemClick)="Clicked.push($event)" />
    <ListView class="click-disabled" [ItemSource]="Units" (ItemClick)="Clicked.push(-1)" (SelectedIndexChange)="Selected = $event" />`
})
class Host {
  Units = Units;
  Clicked: number[] = [];
  Selected = -1;
}

describe('ListView', () => {
  let fixture: ComponentFixture<Host>;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideNoopAnimations()] }); // the rows' @itemFading
    fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  function row(css: string, index: number) {
    return fixture.nativeElement.querySelectorAll(`${css} [role="option"]`)[index] as HTMLElement;
  }

  it('raises ItemClick for a click and for Enter when IsItemClickEnabled is set', () => {
    row('.click-enabled', 1).click();
    row('.click-enabled', 2).dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    fixture.detectChanges();

    expect(fixture.componentInstance.Clicked).toEqual([1, 2]);
  });

  it('selects but raises no ItemClick without IsItemClickEnabled, as in WinUI', () => {
    row('.click-disabled', 2).click();
    fixture.detectChanges();

    expect(fixture.componentInstance.Clicked).toEqual([]);
    expect(fixture.componentInstance.Selected).toBe(2);
  });
});
