import { greet } from 'greet';

/** What the app says to a visitor called `name`, in French. */
export const welcome = (name) => greet(name, 'fr');

/** What the app says to a visitor called `name` who comes back, in French as welcome does. */
export const welcomeBack = (name) => greet(name, 'fr');
