export default class Character {
    constructor(name, type, attack, defence, level = 1, health = 100) {
        if (typeof name != 'string' || name.length < 3 || name.length > 10) {
            throw new Error('bad name');
        }

        const heroTypes = [
            'Bowman',
            'Swordsman',
            'Magician',
            'Undead',
            'Zombie',
            'Daemon',
        ];
        if (!heroTypes.includes(type)) {
            throw new Error('bad type')
        }

        this.name = name;
        this.type = type;
        this.attack = attack;
        this.defence = defence;
        this.level = level;
        this.health = health;
    }

    levelUp() {
        if (this.health > 0) {
            this.level += 1;
            this.attack *= 1.2;
            this.defence *= 1.2;
            this.health = 100;
        } else {
            throw new Error('health <= 0, cannot level up');
        }
    }

    damage(points) {
        if (this.health > 0) {
            this.health -= points * (1 - this.defence / 100);
            if (this.health < 0) { this.health = 0 }
        } else {
            throw new Error('health <= 0, cannot apply damage');
        }
    }
}
