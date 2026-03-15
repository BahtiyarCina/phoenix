import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  Input,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import type { PhoenixMenuNode } from 'phoenix-event-display';

@Component({
  standalone: false,
  selector: 'app-phoenix-menu-item',
  templateUrl: './phoenix-menu-item.component.html',
  styleUrls: ['./phoenix-menu-item.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class PhoenixMenuItemComponent {
  @Input() currentNode: PhoenixMenuNode;
  @ViewChild('phoenixMenuItem') phoenixMenuItem: ElementRef<HTMLDivElement>;
  configTop: number;

  private readonly nodeDescriptionByName: Record<string, string> = {
    Detector: 'Toggle detector geometry visibility for this section.',
    Event: 'Toggle event objects visibility for this section.',
    Labels: 'Show, hide, and customize object labels.',
    Tracks: 'Control how reconstructed tracks are displayed.',
    Jets: 'Control how jets are displayed and scaled.',
    Hits: 'Control how hit collections are displayed.',
    Vertices: 'Control vertex visibility and rendering.',
    MissingEnergy: 'Control missing-energy object visibility.',
    Muons: 'Control muon rendering and visibility.',
    Electrons: 'Control electron rendering and visibility.',
    Photons: 'Control photon rendering and visibility.',
    CaloClusters: 'Control calorimeter cluster rendering.',
    CaloCells: 'Control calorimeter cell rendering.',
  };

  private readonly configTypeDescription: Record<string, string> = {
    checkbox: 'Enable or disable this option.',
    slider: 'Adjust this value continuously.',
    rangeSlider: 'Set minimum and maximum limits for this value.',
    color: 'Pick the display color for this item.',
    select: 'Choose one option from the list.',
    button: 'Run this action immediately.',
    label: 'Read-only information label.',
  };

  constructor(private cdr: ChangeDetectorRef) {}

  calculateConfigTop() {
    if (this.phoenixMenuItem) {
      this.configTop =
        this.phoenixMenuItem.nativeElement.getBoundingClientRect().top;
      this.cdr.detectChanges();
    }
  }

  // Casting to `any` as a workaround to bypass strict template checks.
  castConfigsToAny(configs: PhoenixMenuNode['configs']) {
    return configs as any[];
  }

  getNodeInfo(node: PhoenixMenuNode): string {
    if (!node) {
      return '';
    }

    if (node.description) {
      return node.description;
    }

    if (this.nodeDescriptionByName[node.name]) {
      return this.nodeDescriptionByName[node.name];
    }

    if (node.onToggle) {
      return `Toggle visibility for ${node.name}.`;
    }

    if (node.configs?.length) {
      return `Open settings for ${node.name}.`;
    }

    return '';
  }

  getConfigInfo(config: any): string {
    if (!config) {
      return '';
    }

    if (config.description) {
      return config.description;
    }

    const labelPrefix = config.label ? `${config.label}: ` : '';
    const typeInfo =
      this.configTypeDescription[config.type] ?? 'Adjust this setting.';

    return `${labelPrefix}${typeInfo}`;
  }
}
