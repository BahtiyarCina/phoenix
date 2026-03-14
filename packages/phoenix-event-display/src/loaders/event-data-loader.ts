import { InfoLogger } from '../helpers/info-logger';
import { ThreeManager } from '../managers/three-manager/index';
import { UIManager } from '../managers/ui-manager/index';
import type {
  PhoenixEventData,
  PhoenixEventsData,
} from '../lib/types/event-data';

/** Collection names grouped by object type. */
export type EventCollections = Record<string, string[]>;

/** Metadata entry shape consumed by Phoenix UI. */
export interface EventMetadataEntry {
  label: string;
  value: unknown;
}

/** List of metadata entries for the currently displayed event. */
export type EventMetadata = EventMetadataEntry[];

/** Labels grouped by event data type, collection, and object index. */
export type EventLabels = Record<
  string,
  Record<string, Record<string, unknown>>
>;

/**
 * Event data loader for implementing different event data loaders.
 */
export interface EventDataLoader {
  /** Load one event into the graphics library and UI. */
  buildEventData(
    eventData: PhoenixEventData,
    graphicsLibrary: ThreeManager,
    ui: UIManager,
    infoLogger: InfoLogger,
  ): void;

  /** Get keys of all events in the container. */
  getEventsList(eventsData: PhoenixEventsData): string[];

  /** Get collection names grouped by object type. */
  getCollections(): EventCollections;

  /** Get all objects in a collection by name. */
  getCollection(collectionName: string): unknown;

  /** Get metadata for the current event. */
  getEventMetadata(): EventMetadata;

  /** Add a label to an event object. Returns a unique label ID. */
  addLabelToEventObject(
    label: string,
    collection: string,
    indexInCollection: number,
  ): string;

  /** Get the labels object. */
  getLabelsObject(): EventLabels;
}
