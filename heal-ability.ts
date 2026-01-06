import { Ability } from "./ability";

export class healAbilityLevelOne implements Ability {
  private healing = 30;

  execute(targetId: number): void {
    console.log(
      `healing the target with id: ${targetId}, healing total is: ${this.healing}`,
    );
  }
}
