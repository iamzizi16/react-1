import { Todo } from './todo.js';

const todoApp = new Todo();

todoApp.tambah("Belajar JavaScript");
todoApp.tambah("Belajar React");

console.log("List Awal:");
console.log(todoApp.tampil());

todoApp.selesai(todoApp.tampil()[0].id);

console.log("List Setelah Ditandai Selesai:");
console.log(todoApp.tampil());
