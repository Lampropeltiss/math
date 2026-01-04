import Character from "./baseHero";

export default class MagicTypes extends Character {
    constructor(name, type, attack, defence) {
        super(name, type, attack, defence);
        this._stoned = false;

        this._baseAttack = attack;
        this._attack = attack;
    }

    get stoned() {
        return this._stoned;
    }

    set stoned(isStoned) {
        this._stoned = Boolean(isStoned);
    }

    get attack() {
        return this._attack;
    }

    set attack(distance) {
        this._attack = this._stoned
            ? Math.floor(this._baseAttack - Math.log2(distance) * 5)
            : Math.floor(this._baseAttack * (11 - distance) / 10);
        if (this._attack < 0) this._attack = 0;
    }

}