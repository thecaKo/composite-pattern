import { Ability } from "./ability";

export class damageAbilityLevelOne implements Ability {
  private damage = 10;

  execute(targetId: number): void {
    console.log(
      `attacking the target with id: ${targetId},  total damage is: ${this.damage}`,
    );
  }
}
