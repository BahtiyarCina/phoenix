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
  @Input() currentNode!: PhoenixMenuNode;
  @ViewChild('phoenixMenuItem') phoenixMenuItem!: ElementRef<HTMLDivElement>;
  configTop!: number;

  private readonly nodeDescriptionByName: Record<string, string> = {
    'Event Data':
      'Reconstructed physics objects, kinematics, and raw detector hits associated with a specific collision event.',
    Event:
      'Reconstructed physics objects, kinematics, and raw detector hits associated with a specific collision event.',
    Labels:
      'UI annotations providing spatial identification and metadata for specific physics objects and detector components.',
    Detector:
      '3D geometric representation of the experimental apparatus, including active sensors and passive materials.',
    Tracks:
      'Reconstructed trajectories of charged particles traversing the inner detector, derived from hit patterns and magnetic field deflection.',
    Jets: 'Collimated sprays of hadrons resulting from the fragmentation and hadronization of high-energy quarks and gluons.',
    Photons:
      'Massless gauge bosons mediating the electromagnetic force, typically identified as isolated electromagnetic showers without an associated inner detector track.',
    Hits: 'Discrete spatial coordinates representing localized energy deposition in sensitive detector elements.',
    Electrons:
      'Charged leptons identified by a reconstructed track in the inner detector matching an energy cluster in the electromagnetic calorimeter.',
    Muons:
      'Massive charged leptons acting as minimum ionizing particles (MIPs), penetrating inner layers to leave track signatures in the outermost muon spectrometer.',
    CaloCells:
      'Individual readout channels of the calorimeter representing localized, discrete energy deposits.',
    Clusters:
      'Topologically grouped adjacent calorimeter cells, representing the total deposited energy of a particle shower.',
    CaloClusters:
      'Topologically grouped adjacent calorimeter cells, representing the total deposited energy of a particle shower.',
    Vertices:
      'Reconstructed 3D spatial coordinates indicating interaction points (primary for the hard scatter, secondary for long-lived particle decays).',
    'Missing Energy (MET)':
      'The negative vector sum of transverse momenta in an event, indicating non-interacting particles like neutrinos or potential BSM candidates.',
    MissingEnergy:
      'The negative vector sum of transverse momenta in an event, indicating non-interacting particles like neutrinos or potential BSM candidates.',
    'Beam Pipe':
      'The central ultra-high vacuum chamber enclosing the interaction region where particle beams circulate.',
    Tracker:
      'The innermost semiconductor or gaseous detector volumes optimized for high-resolution spatial tracking and momentum measurement of charged particles.',
    ECal: 'Dense detector layers designed to induce and accurately measure electromagnetic showers from electrons and photons.',
    HCal: 'Detector volumes utilizing strong interactions to absorb and measure the energy of neutral and charged hadrons.',
    Magnets:
      'Solenoidal or toroidal superconducting coils generating the required magnetic field to bend charged particles for momentum derivation.',
    'Muon Chambers':
      'Outermost tracking detectors specifically designed for the identification and precise momentum measurement of highly penetrating muons.',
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

    return '';
  }

  getConfigInfo(config: any): string {
    if (!config) {
      return '';
    }

    if (config.description) {
      return config.description;
    }

    return '';
  }
}
