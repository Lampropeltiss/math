import { Bowman, Daemon, Magician, Swordsman, Undead, Zombie } from '../heroTypes.js';

test.each([
    [100, Zombie],
    [10, Swordsman],
])('should level up a hero', (health, heroType) => {
    let hero = new heroType('GoodName');
    hero.health = health;

    hero.level += 1;
    hero.attack *= 1.2;
    hero.defence *= 1.2;
    hero.health = 100;

    const upgradedHero = new heroType('GoodName');
    upgradedHero.health = health;
    upgradedHero.levelUp();
    expect(upgradedHero).toStrictEqual(hero);
})

test.each([
    [0, Undead],
    [0, Magician],
    [-10, Daemon],
    [-10, Bowman],
])('should throw error for dead hero', (health, heroType) => {
    let hero = new heroType('GoodName');
    hero.health = health;

    function levelUpHero() { hero.levelUp() }
    expect(levelUpHero).toThrow();
})

test.each([
    [100, Zombie],
    [10, Swordsman],
])('should apply damage', (health, heroType) => {
    let hero = new heroType('GoodName');
    const damagedHero = new heroType('GoodName');
    damagedHero.health = health;

    const damagePoints = 20;

    hero.health = health - damagePoints * (1 - hero.defence / 100);
    if (hero.health < 0) { hero.health = 0 }
    damagedHero.damage(damagePoints);
    expect(damagedHero).toStrictEqual(hero);
})

test.each([
    [0, Undead],
    [0, Magician],
    [-10, Daemon],
    [-10, Bowman],
])('should throw error for dead hero', (health, heroType) => {
    let hero = new heroType('GoodName');
    hero.health = health;

    function applyDamage() { hero.damage(20) }
    expect(applyDamage).toThrow();
})