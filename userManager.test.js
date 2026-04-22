const { createUserManager } = require('./index');

describe('Система управління користувачами (Марчук Богдан)', () => {
  let manager;

  beforeEach(() => {
    manager = createUserManager();
  });

  test('Створення користувача для Богдана', () => {
    // Имя изменено на Богдан
    const user = manager.createUser({ name: 'Bogdan Marchuk', email: 'bogdan.m@ukr.net' });
    expect(user.id).toBeDefined();
    expect(user.name).toBe('Bogdan Marchuk');
  });

  test('Перевірка валідації email', () => {
    expect(() => {
      manager.createUser({ name: 'Bogdan', email: 'wrong-email' });
    }).toThrow('Invalid email format');
  });

  test('Пошук користувача за ID', () => {
    const user = manager.createUser({ name: 'Test', email: 'test@test.com' });
    const found = manager.getUser(user.id);
    expect(found.id).toBe(user.id);
  });

  test('Видалення користувача', () => {
    const user = manager.createUser({ name: 'DeleteMe', email: 'del@test.com' });
    manager.deleteUser(user.id);
    expect(manager.getUser(user.id)).toBeNull();
  });
});