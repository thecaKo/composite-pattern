import { Ability } from "./ability";

export class ComboAbility implements Ability {
  private abilities: Ability[] = [];

  addAbility(item: Ability) {
    this.abilities.push(item);
  }

  removeAbility(item: Ability) {
    const index = this.abilities.indexOf(item);

    this.abilities.slice(index, 1);
  }

  execute(targetId: number): void {
    this.abilities.forEach((ability) => ability.execute(targetId));
  }
}
