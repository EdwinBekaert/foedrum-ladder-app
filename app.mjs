import { welcome } from './welcome.mjs';

// `npm start -- Ada` welcomes Ada; with no name, a visitor.
console.log(welcome(process.argv[1] ?? 'visitor'));
