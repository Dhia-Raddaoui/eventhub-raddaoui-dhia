import { signal } from '@angular/core';

// Kept outside EventList so the favorites are not lost when the user changes page
export const favoriteIds = signal<number[]>([]);
