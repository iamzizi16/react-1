export class Todo {
  constructor() {
    this.list = [];
  }

  tambah(todo) {
    this.list.push({ id: Date.now(), nama: todo, selesai: false });
  }

  tampil() {
    return this.list;
  }

  selesai(id) {
    this.list = this.list.map(item => 
      item.id === id ? { ...item, selesai: true } : item
    );
  }
}
