import { Ability } from "./ability";
import { ComboAbility } from "./combo-ability";
import { damageAbilityLevelOne } from "./damage-ability";
import { healAbilityLevelOne } from "./heal-ability";

function runAbility(ability: Ability, targetId: number) {
  ability.execute(targetId);
}

const healing = new healAbilityLevelOne();
const fireball = new damageAbilityLevelOne();

const twiceFireball = new ComboAbility();

twiceFireball.addAbility(fireball);
twiceFireball.addAbility(fireball);

runAbility(twiceFireball, 2);
