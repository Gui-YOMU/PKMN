export class Attack {
    constructor(name, category, type, power, accuracy, count) {
        this.name = name,
            this.category = category,
            this.type = type,
            this.power = power,
            this.accuracy = accuracy,
            this.count = count
    }
}

export class Monster {
    constructor(name, type, healthMax, health, physATK, physDEF, specATK, specDEF, speed, attackSet) {
        this.name = name,
            this.type = type,
            this.healthMax = healthMax,
            this.health = health,
            this.physATK = physATK,
            this.physDEF = physDEF,
            this.specATK = specATK,
            this.specDEF = specDEF,
            this.speed = speed,
            this.attackSet = attackSet
    }
}

export class Type {
    constructor(coloredname, name, effective, weak, uneffective) {
        this.coloredname = coloredname,
        this.name = name,
        this.effective = effective,
        this.weak = weak,
        this.uneffective = uneffective
    }
}