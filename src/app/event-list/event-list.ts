import { Component, computed, signal } from '@angular/core';
import { EVENTS } from '../data/events';
import { favoriteIds } from '../data/favorites';
import { EventCard } from '../event-card/event-card';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  categories = ['All', 'Workshop', 'Talk', 'Sport', 'Meetup'];

  events = signal(EVENTS);
  selectedCategory = signal('All');
  favorites = favoriteIds;

  favoriteCount = computed(() => this.favorites().length);

  filteredEvents = computed(() => {
    const category = this.selectedCategory();
    if (category === 'All') {
      return this.events();
    }
    return this.events().filter((event) => event.category === category);
  });

  selectCategory(category: string) {
    this.selectedCategory.set(category);
  }

  toggleFavorite(id: number) {
    this.favorites.update((ids) =>
      ids.includes(id) ? ids.filter((favoriteId) => favoriteId !== id) : [...ids, id],
    );
  }
}
