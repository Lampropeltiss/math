import {
    Magician,
    Daemon
} from '../heroTypes'

test.each([
  [Magician, true],
  [Daemon, true],
  [Magician, false],
  [Daemon, false],
])('should set and get stoned state for %s (%s)', (magicType, isStoned) => {
  const hero = new magicType('MagicHero');
  hero.stoned = isStoned;
  expect(hero.stoned).toBe(isStoned);
  hero.stoned = !isStoned;
  expect(hero.stoned).toBe(!isStoned);
});

test.each([
    [Magician, false, 1, 10],
    [Daemon, false, 2, 9],
    [Magician, false, 5, 6],
    [Magician, false, 10, 1],
    [Magician, false, 11, 0],
    [Magician, false, 12, 0],
    [Magician, true, 1, 10],
    [Daemon, true, 2, 5],
    [Daemon, true, 3, 2],
    [Magician, true, 4, 0],
])('should set and get attack for %s (stoned=%s, distance=%s, expected attack=%s)', (magicType, isStoned, distance, expectedAttack) => {
    const hero = new magicType('MagicHero');
    hero.stoned = isStoned;

    hero.attack = distance;
    // console.log('%s: stoned=%s, distance=%s, attack=%s', hero.type, hero.stoned, distance, hero.attack);
    expect(hero.attack).toBe(expectedAttack);
    
    // проверяет, что повторный вызов работает корректно 
    // (что атака считается от базового значения, 
    // а не вычисленного позже)
    hero.attack = distance;
    expect(hero.attack).toBe(expectedAttack);
    // console.log('%s: stoned=%s, distance=%s, attack=%s', hero.type, hero.stoned, distance, hero.attack);
})